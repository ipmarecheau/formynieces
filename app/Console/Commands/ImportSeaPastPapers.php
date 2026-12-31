<?php

namespace App\Console\Commands;

use App\Services\PastPapers\SeaBankImporter;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('sea-papers:import {years?* : Only these paper years (default: all 20)}')]
#[Description('PB-01: import the SEA Mathematics past paper bank (every version, objectives, module links)')]
class ImportSeaPastPapers extends Command
{
    public function handle(SeaBankImporter $importer): int
    {
        $years = array_map('intval', (array) $this->argument('years'));
        $result = $importer->import($years);

        $this->info(sprintf(
            'Imported %d papers, %d questions, %d versions; %d objectives (%d new module links).',
            $result['papers'], $result['questions'], $result['versions'], $result['objectives'], $result['mapped'],
        ));

        return self::SUCCESS;
    }
}
