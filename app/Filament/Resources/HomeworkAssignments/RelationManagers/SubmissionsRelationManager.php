<?php

namespace App\Filament\Resources\HomeworkAssignments\RelationManagers;

use App\Models\HomeworkSubmission;
use App\Services\Homework\HomeworkService;
use Filament\Actions\Action;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Notifications\Notification;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Schemas\Components\Text;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\HtmlString;

/**
 * HW-05/06/09 — every child in the class, handed in, late or missing; open their pages at
 * full size, and mark with a comment (prefilled from the AI's suggestion, never sent until
 * the teacher saves).
 */
class SubmissionsRelationManager extends RelationManager
{
    protected static string $relationship = 'submissions';

    protected static ?string $title = 'Submissions';

    public function table(Table $table): Table
    {
        return $table
            ->modifyQueryUsing(fn (Builder $query) => $query->with(['student', 'pages', 'assignment']))
            ->columns([
                TextColumn::make('student.name')->label('Child')->searchable(),
                TextColumn::make('status')
                    ->badge()
                    ->state(fn (HomeworkSubmission $record): string => HomeworkSubmission::statusLabel($record->status()))
                    ->color(fn (HomeworkSubmission $record): string => match ($record->status()) {
                        HomeworkSubmission::STATUS_MARKED => 'success',
                        HomeworkSubmission::STATUS_HANDED_IN => 'info',
                        HomeworkSubmission::STATUS_LATE => 'warning',
                        HomeworkSubmission::STATUS_MISSING => 'danger',
                        default => 'gray',
                    }),
                TextColumn::make('submitted_at')->label('Handed in')->since()->placeholder('—'),
                TextColumn::make('pages_count')->label('Pages')->counts('pages'),
                TextColumn::make('mark')->placeholder('—'),
                TextColumn::make('ai_suggested_mark')->label('AI suggests')->placeholder('—')->color('gray'),
            ])
            ->filters([
                SelectFilter::make('state')
                    ->options(['handed_in' => 'Handed in, not marked', 'not_handed_in' => 'Not handed in', 'marked' => 'Marked'])
                    ->query(fn (Builder $query, array $data) => match ($data['value'] ?? null) {
                        'handed_in' => $query->whereNotNull('submitted_at')->whereNull('marked_at'),
                        'not_handed_in' => $query->whereNull('submitted_at'),
                        'marked' => $query->whereNotNull('marked_at'),
                        default => $query,
                    }),
            ])
            ->recordActions([
                Action::make('pages')
                    ->label('Open pages')
                    ->icon(Heroicon::OutlinedPhoto)
                    ->visible(fn (HomeworkSubmission $record): bool => $record->pages->isNotEmpty())
                    ->modalHeading(fn (HomeworkSubmission $record): string => "{$record->student->name} — {$record->assignment->title}")
                    ->modalSubmitAction(false)
                    ->modalCancelActionLabel('Close')
                    ->modalWidth('5xl')
                    ->schema(fn (HomeworkSubmission $record): array => [
                        Text::make(new HtmlString(view('filament.homework-pages', ['submission' => $record])->render())),
                    ]),
                Action::make('mark')
                    ->label(fn (HomeworkSubmission $record): string => $record->marked_at ? 'Change mark' : 'Mark')
                    ->icon(Heroicon::OutlinedCheckBadge)
                    ->visible(fn (HomeworkSubmission $record): bool => $record->submitted_at !== null)
                    ->fillForm(fn (HomeworkSubmission $record): array => [
                        'mark' => $record->mark ?? $record->ai_suggested_mark,
                        'comment' => $record->comment ?? $record->ai_suggested_comment,
                    ])
                    ->schema(fn (HomeworkSubmission $record): array => array_values(array_filter([
                        $record->ai_reading ? Text::make(new HtmlString('<strong>AI reading (check before you save):</strong><br>'.nl2br(e($record->ai_reading)))) : null,
                        TextInput::make('mark')->required()->maxLength(40)->placeholder('8/10'),
                        Textarea::make('comment')->rows(3),
                    ])))
                    ->action(function (HomeworkSubmission $record, array $data): void {
                        app(HomeworkService::class)->mark($record, $data['mark'], $data['comment'] ?? null);
                        Notification::make()->title('Marked — sent to the child and their guardian')->success()->send();
                    }),
            ]);
    }
}
