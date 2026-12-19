<?php

/** HT-01..03 — the public "How we teach" methodology page. */
it('explains the loop step by step', function () {
    $this->get(route('how-we-teach'))
        ->assertOk()
        ->assertSeeText('The daily mission')
        ->assertSeeText('Lesson first')
        ->assertSeeText('Practice with help that fades')
        ->assertSeeText('Learned, then Mastered')
        ->assertSeeText('When your child is stuck')
        ->assertSeeText('Where the AI fits')
        ->assertSeeText('Spaced review');
})->group('scenario:HT-01');

it('names the evidence and sets honest expectations', function () {
    $this->get(route('how-we-teach'))
        ->assertOk()
        ->assertSee('https://eric.ed.gov/?id=EJ946764', false)                    // VanLehn 2011
        ->assertSee('https://files.eric.ed.gov/fulltext/ED594575.pdf', false)     // Beck & Gong 2013
        ->assertSee('https://ies.ed.gov/ncee/wwc/Study/88770', false)             // Rohrer et al. 2020
        ->assertSeeText('What results to expect')
        ->assertSeeText('What we deliberately do not do');
})->group('scenario:HT-02');

it('is linked from the footer and the FAQ and listed in the sitemap', function () {
    $this->get(route('about'))->assertOk()->assertSee(route('how-we-teach'), false);
    $this->get(route('faq'))->assertOk()->assertSee(route('how-we-teach'), false);
    $this->get(route('sitemap'))->assertOk()->assertSee(route('how-we-teach'), false);
})->group('scenario:HT-03');
