<?php

/** FQ-01..05 — the FAQ answers the questions parents actually ask, and funnels to a call. */
it('answers the programme questions', function () {
    $this->get(route('faq'))
        ->assertOk()
        ->assertSee('What exactly is SmoothSeas?')
        ->assertSee('Who is it for?')
        ->assertSee('When should we start?')
        ->assertSee('Does it replace school or extra lessons?');
})->group('scenario:FQ-01');

it('answers the child-experience questions', function () {
    $this->get(route('faq'))
        ->assertOk()
        ->assertSee('How does it know what my child needs?')
        ->assertSee('My child is behind. Will this make them feel bad?')
        ->assertSee('How much time does it take each day?')
        ->assertSee('What does a re-teach actually look like?')
        ->assertSee('class nights', false)
        ->assertSee('unlimited');
})->group('scenario:FQ-02');

it('answers the parent questions', function () {
    $this->get(route('faq'))
        ->assertOk()
        ->assertSee('How do I track progress?')
        ->assertSee('What happens when life happens')
        ->assertSee('screen time')
        ->assertSee('Pause with one tap');
})->group('scenario:FQ-03');

it('answers the money and safety questions', function () {
    $this->get(route('faq'))
        ->assertOk()
        ->assertSee('$600 TTD per month')
        ->assertSee('$800 TTD per month')
        ->assertDontSee('$500')
        ->assertSee('free placement call')
        ->assertSee('not refundable')
        ->assertDontSee('$200')
        ->assertDontSee('refund every cent')
        ->assertDontSee('money-back')
        ->assertSee('never sold or shared')
        ->assertSee('governed');
})->group('scenario:FQ-04');

it('funnels to the onboarding call at the end', function () {
    $this->get(route('faq'))
        ->assertOk()
        ->assertSee('Book a free 15-minute call')
        ->assertSee(route('book.call'));
})->group('scenario:FQ-05');

it('explains how we teach and the research behind it', function () {
    $this->get(route('faq'))
        ->assertOk()
        ->assertSeeText('How we teach')
        ->assertSeeText('What happens when my child gets stuck?')
        ->assertSeeText('How do you know a topic is really learned?')
        ->assertSeeText('Is this based on research?')
        ->assertSeeText('Alpha School')
        ->assertSeeText('What results should we expect?')
        ->assertSee('https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html', false)
        ->assertSee(route('how-we-teach'), false);
})->group('scenario:FQ-07');
