{{-- A QR code that opens /go/pair?code=… on the child's device, which signs them straight in
     (the code still works once and expires). Shown on wide screens only: on a phone the parent
     is already holding the device, so the code or "Open the Kids app" is the way in.
     $code: the 6-digit pairing code; $name: the child's name. --}}
<style>
    .pair-qr { display: none; }
    @media (min-width: 700px) {
        .pair-qr { display: flex; align-items: center; gap: 12px; margin-top: 12px; text-align: left; font-size: 13px; }
        .pair-qr img { flex: none; width: 120px; height: 120px; background: #fff; padding: 6px; border-radius: 10px; border: 1px solid rgba(15,23,42,.12); }
    }
</style>
<div class="pair-qr">
    <img src="{{ (new \chillerlan\QRCode\QRCode(new \chillerlan\QRCode\QROptions([
            'eccLevel' => \chillerlan\QRCode\Common\EccLevel::L,
            'scale' => 4,
            'addQuietzone' => false,
        ])))->render(route('student.pair', ['code' => $code])) }}"
         alt="QR code that signs {{ $name }} in" width="120" height="120">
    <span>On a computer? Scan this with {{ $name }}'s phone or tablet camera to sign them in.</span>
</div>
