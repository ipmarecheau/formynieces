// ZM-01..11 — the class page: the Zoom meeting (Meeting SDK, component view) beside the
// activity panel. Loaded only on /class, and the SDK itself only by dynamic import, so no
// other page pays for it. No Alpine here on purpose: the panel is a Livewire component, and
// an x-data wrapper around wire:click content swallows the clicks (see the class-bar notes).

import { nextVideoSize } from './class-room-fit';

const root = document.getElementById('zoom-root');

if (root) {
    const data = root.dataset;
    const status = document.querySelector('[data-class-status]');
    const fallback = document.querySelector('[data-class-fallback]');
    const stage = document.querySelector('[data-class-panel="class"]');
    const panel = document.querySelector('[data-class-panel="activity"]');
    const badge = document.querySelector('[data-class-badge]');
    const tabs = document.querySelectorAll('[data-class-tab]');
    const tabBar = document.querySelector('.cr-tabs');
    const narrow = window.matchMedia('(max-width: 899.98px)');

    let client = null;
    let joined = false;

    // ── ZM-09: Class | Activity tabs on a phone. The meeting is moved off-screen, never removed.
    const showTab = (name) => {
        document.body.dataset.tab = name;
        tabs.forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.classTab === name)));
        if (name === 'activity') {
            badge.hidden = true;
        }
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => showTab(tab.dataset.classTab)));

    // ── ZM-10: a new question, nudge or practice lights the Activity badge and brings her to it.
    const seen = new Set();
    const noticeActivities = (announce) => {
        panel.querySelectorAll('[data-activity]').forEach((card) => {
            const id = card.dataset.activity;
            if (seen.has(id)) {
                return;
            }
            seen.add(id);
            if (announce && narrow.matches && document.body.dataset.tab !== 'activity') {
                badge.hidden = false;
                setTimeout(() => showTab('activity'), 700);
            }
        });
    };
    noticeActivities(true);
    new MutationObserver(() => noticeActivities(true)).observe(panel, { childList: true, subtree: true });

    // ── ZM-05: anything that stops the meeting starting here offers the Zoom app instead.
    // Zoom's own error box covers the whole page (tabs + Open in Zoom), so take the client down first.
    let sdk = null;
    const showFallback = (reason) => {
        console.warn('[class] in-app meeting unavailable:', reason);
        try {
            sdk?.destroyClient();
        } catch (error) {
            // Nothing left to tear down.
        }
        document.body.dataset.fallback = '1'; // CSS hides Zoom's layers, even ones it adds after this
        client = null;
        status.hidden = true;
        fallback.hidden = false;
    };

    const videoSize = () => {
        const width = Math.max(240, Math.floor(stage.clientWidth - 24));
        const height = Math.max(180, Math.min(Math.round((width * 9) / 16), window.innerHeight - 220));

        return { width, height };
    };

    // ── ZM-02: Leave class (or the teacher ending the meeting) goes back to the voyage map.
    const leaveUrl = data.zoomLeaveUrl;
    document.querySelector('[data-class-leave]')?.addEventListener('click', async (event) => {
        if (!joined || !client) {
            return;
        }
        event.preventDefault();
        try {
            await client.leaveMeeting();
        } catch (error) {
            // Leaving failed — go home anyway; Zoom drops her when the page goes.
        }
        window.location.href = leaveUrl;
    });

    const start = async () => {
        let ZoomMtgEmbedded;
        try {
            ({ default: ZoomMtgEmbedded } = await import('@zoom/meetingsdk/embedded'));
        } catch (error) {
            showFallback(error);
            return;
        }

        sdk = ZoomMtgEmbedded;
        const support = ZoomMtgEmbedded.checkSystemRequirements?.();
        if (support && support.browserInfo && support.features && support.features.length === 0) {
            showFallback('browser not supported');
            return;
        }

        client = ZoomMtgEmbedded.createClient();

        try {
            await client.init({
                zoomAppRoot: root,
                language: 'en-US',
                patchJsMedia: true,
                leaveOnPageUnload: true,
                customize: {
                    video: {
                        isResizable: false,
                        popper: { disableDraggable: true },
                        viewSizes: { default: videoSize() },
                    },
                },
            });

            await client.join({
                sdkKey: data.zoomSdkKey,
                signature: data.zoomSignature,
                meetingNumber: data.zoomMeeting,
                password: data.zoomPasscode,
                userName: data.zoomName,
            });
        } catch (error) {
            showFallback(error?.reason || error);
            return;
        }

        joined = true;
        status.hidden = true;

        // ZM-01: she starts muted (camera starts off — the SDK never starts video by itself).
        if (data.zoomStartMuted === '1') {
            client.mute(true).catch(() => {});
        }

        client.on('connection-change', (payload) => {
            if (payload?.state === 'Closed') {
                window.location.href = leaveUrl;
            }
        });

        // ZM-08 (live audit): keep Zoom's whole view — her own tile and the Mute / Video / Leave bar
        // included — above the fold and the tab bar. Zoom only takes a tile size, so measure and re-solve.
        let size = videoSize();
        let previous = null;
        let fitting = false;
        let fitAgain = false;
        const room = () => {
            const tabsHeight = narrow.matches && tabBar ? tabBar.offsetHeight : 0;

            return Math.floor(window.innerHeight - tabsHeight - 12 - (root.getBoundingClientRect().top + window.scrollY));
        };
        const drawn = () => Math.max(0, ...[...root.children].map((child) => Math.max(child.scrollHeight, child.getBoundingClientRect().height)));
        const fit = async () => {
            if (fitting) {
                fitAgain = true;
                return;
            }
            fitting = true;
            try {
                for (let step = 0; step < 5 && client; step++) {
                    await new Promise((resolve) => setTimeout(resolve, 600)); // let Zoom redraw before measuring
                    const height = drawn();
                    const next = height ? nextVideoSize(size, height, room(), stage.clientWidth - 24, previous) : null;
                    if (!next) {
                        break;
                    }
                    // Zoom refuses resizes while she waits to be let in ("on hold", 5004): keep the old size.
                    // It returns a promise on some calls and nothing on others, and can throw outright.
                    const applied = await new Promise((resolve) => resolve(client.updateVideoOptions({ viewSizes: { default: next } }))).then(() => true, () => false);
                    if (!applied) {
                        break;
                    }
                    previous = { height: size.height, drawn: height };
                    size = next;
                }
            } finally {
                fitting = false;
            }
            if (fitAgain) {
                fitAgain = false;
                fit();
            }
        };
        const refit = () => {
            previous = null; // the layout changed, so what we learned about Zoom's chrome no longer holds
            fit();
        };

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(refit, 200);
        });
        let drawTimer;
        new ResizeObserver(() => {
            clearTimeout(drawTimer);
            drawTimer = setTimeout(fit, 250);
        }).observe(root);
        client.on('user-added', refit);
        client.on('user-removed', refit);
        fit();
    };

    start();
}
