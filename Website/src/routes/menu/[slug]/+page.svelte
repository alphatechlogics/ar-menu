<script lang="ts">
    import { onMount } from "svelte";
    import { browser } from "$app/environment";
    import { page } from "$app/stores";
    import { base } from "$app/paths";
    import NeedleEngine from "../../../components/NeedleEngine.svelte";

    export let data;

    let NeedleXRSession: any;
    let WebXR: any;
    let isARSupported = false;
    let isCheckingSupport = true;
    let showQROverlay = false;
    let currentUrl = "";

    onMount(async () => {
        if (browser) {
            // Set current URL for QR code
            currentUrl = window.location.href;

            try {
                // Import Needle Engine modules only on the client side
                const needleModule = await import("@needle-tools/engine");
                NeedleXRSession = needleModule.NeedleXRSession;
                WebXR = needleModule.WebXR;
                await checkARSupport();
                needleModule.onStart((ctx) => {
                    const orbit = ctx.mainCamera?.getComponent(
                        needleModule.OrbitControls,
                    );
                    if (orbit) {
                        orbit.autoFit = false;
                        setTimeout(() => {
                            orbit.fitCamera({
                                immediate: false,
                                fitOffset: .5,
                            });
                        }, 200);
                    }
                });
            } catch (error) {
                console.error("Error loading Needle Engine:", error);
                // Fallback: assume AR is not supported and show QR code
                isARSupported = false;
                isCheckingSupport = false;
            }
        }
    });

    async function checkARSupport() {
        try {
            // Check if AR is supported using Needle Engine's AR support detection
            isARSupported = await NeedleXRSession.isARSupported();
        } catch (error) {
            isARSupported = false;
        } finally {
            isCheckingSupport = false;
        }
    }

    async function openInAR() {
        if (NeedleXRSession && browser && isARSupported) {
            try {
                await NeedleXRSession.start("immersive-ar");
            } catch (error) {
                console.error("Error starting AR session:", error);
                alert("Failed to start AR session");
            }
        }
    }

    function createQRCode() {
        if (browser) {
            // Show QR overlay instead of opening new window
            showQROverlay = true;
        }
    }

    function closeQROverlay() {
        showQROverlay = false;
    }

    function copyToClipboard() {
        if (browser && navigator.clipboard) {
            navigator.clipboard
                .writeText(currentUrl)
                .then(() => {
                    alert("URL copied to clipboard!");
                })
                .catch(() => {
                    alert("Failed to copy URL");
                });
        }
    }
</script>

<div class="dish-detail">
    <div class="content-container">
        <div class="model-section">
            <!-- 3D model will be rendered here by the layout -->
            <div class="model-space">
                <NeedleEngine
                    background-image="transparent"
                    environment-image="studio"
                    contact-shadows
                    tonemapping="linear"
                    src="{base}/{data.sceneFile}"
                />
            </div>

            {#if isCheckingSupport}
                <button class="ar-section ar-button checking" disabled>
                    ⏳ Checking AR support...
                </button>
            {:else if isARSupported}
                <button class="ar-section ar-button" on:click={openInAR}>
                    🥽 Open in AR
                </button>
            {:else}
                <div class="ar-section button-group">
                    <button class="qr-button" on:click={createQRCode}>
                        📱 Open on Phone
                    </button>
                    <p class="ar-info">
                        AR not supported on this device. Scan QR code with your
                        phone to view in AR!
                    </p>
                </div>
            {/if}
        </div>

        <div class="info-section">
            <div class="dish-header">
                <h1 class="dish-title">{data.dish.name}</h1>
                <p class="dish-price">{data.dish.price}</p>
            </div>

            <div class="dish-description">
                <h3>Description</h3>
                <p>{data.dish.description}</p>
            </div>

            {#if data.dish.ingredients && data.dish.ingredients.length > 0}
                <div class="ingredients">
                    <h3>Ingredients</h3>
                    <ul>
                        {#each data.dish.ingredients as ingredient}
                            <li>{ingredient}</li>
                        {/each}
                    </ul>
                </div>
            {/if}

            <div class="actions">
                <a href="/menu" class="back-button">← Back to Menu</a>
            </div>
        </div>
    </div>
</div>

<!-- QR Code Overlay -->
{#if showQROverlay}
    <div
        class="qr-overlay"
        on:click={closeQROverlay}
        on:keydown={(e) => e.key === "Escape" && closeQROverlay()}
    >
        <div class="qr-popup" on:click|stopPropagation>
            <button class="close-button" on:click={closeQROverlay}>×</button>

            <div class="qr-content">
                <h3>📱 Scan with your phone</h3>
                <p class="qr-instructions">
                    Point your phone's camera at this QR code to open this page
                    in AR
                </p>

                <div class="qr-code-container">
                    <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data={encodeURIComponent(
                            currentUrl,
                        )}"
                        alt="QR Code for {currentUrl}"
                        class="qr-code-image"
                    />
                </div>

                <div class="url-section">
                    <p class="url-label">Or visit this URL:</p>
                    <div class="url-container">
                        <span class="url-text">{currentUrl}</span>
                        <button
                            class="copy-button"
                            on:click={copyToClipboard}
                            title="Copy to clipboard"
                        >
                            📋
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
{/if}

<style>
    .dish-detail {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
    }

    .content-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 40px;
        align-items: start;
    }

    .model-section {
        position: sticky;
        top: 20px;
    }

    .model-space {
        height: 400px;
        margin-bottom: 20px;
        border-radius: 12px;
        overflow: hidden;
        position: relative;
    }

    .model-space :global(needle-engine) {
        width: 100%;
        height: 100%;
        border-radius: 12px;
    }

    .ar-section {
        margin-bottom: 20px;
    }

    .ar-button {
        width: 100%;
        background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 12px;
        padding: 16px 24px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        transition:
            transform 0.2s,
            box-shadow 0.2s;
    }

    .ar-button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .ar-button.checking {
        background: linear-gradient(45deg, #95a5a6 0%, #7f8c8d 100%);
        cursor: not-allowed;
    }

    .button-group {
        width: 100%;
    }

    .qr-button {
        width: 100%;
        background: linear-gradient(45deg, #2ecc71 0%, #27ae60 100%);
        color: white;
        border: none;
        border-radius: 12px;
        padding: 16px 24px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        transition:
            transform 0.2s,
            box-shadow 0.2s;
        margin-bottom: 12px;
    }

    .qr-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(46, 204, 113, 0.3);
    }

    .ar-info {
        margin: 0;
        font-size: 0.9rem;
        color: #666;
        text-align: center;
        line-height: 1.4;
    }

    .info-section {
        background: white;
        border-radius: 12px;
        padding: 30px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .dish-header {
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 2px solid #f0f0f0;
    }

    .dish-title {
        margin: 0 0 10px 0;
        font-size: 2.5rem;
        color: #333;
        font-weight: bold;
    }

    .dish-price {
        margin: 0;
        font-size: 2rem;
        font-weight: bold;
        color: #e74c3c;
    }

    .dish-description {
        margin-bottom: 30px;
    }

    .dish-description h3,
    .ingredients h3 {
        margin: 0 0 12px 0;
        font-size: 1.3rem;
        color: #333;
    }

    .dish-description p {
        margin: 0;
        color: #666;
        line-height: 1.6;
        font-size: 1.1rem;
    }

    .ingredients {
        margin-bottom: 30px;
    }

    .ingredients ul {
        margin: 0;
        padding-left: 20px;
    }

    .ingredients li {
        margin-bottom: 8px;
        color: #666;
        font-size: 1rem;
    }

    .actions {
        padding-top: 20px;
        border-top: 2px solid #f0f0f0;
    }

    .back-button {
        color: #667eea;
        text-decoration: none;
        font-weight: bold;
        font-size: 1.1rem;
        transition: color 0.2s;
    }

    .back-button:hover {
        color: #764ba2;
    }

    /* QR Overlay Styles */
    .qr-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        backdrop-filter: blur(4px);
    }

    .qr-popup {
        background: white;
        border-radius: 20px;
        padding: 30px;
        max-width: 400px;
        width: 90%;
        max-height: 80vh;
        position: relative;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        animation: popup-appear 0.3s ease-out;
    }

    @keyframes popup-appear {
        from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }

    .close-button {
        position: absolute;
        top: 15px;
        right: 20px;
        background: none;
        border: none;
        font-size: 2rem;
        color: #666;
        cursor: pointer;
        padding: 5px;
        line-height: 1;
    }

    .close-button:hover {
        color: #333;
    }

    .qr-content {
        text-align: center;
    }

    .qr-content h3 {
        margin: 0 0 10px 0;
        color: #333;
        font-size: 1.4rem;
    }

    .qr-instructions {
        margin: 0 0 20px 0;
        color: #666;
        font-size: 1rem;
        line-height: 1.4;
    }

    .qr-code-container {
        margin: 20px 0;
        display: flex;
        justify-content: center;
    }

    .qr-code-image {
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .url-section {
        margin-top: 25px;
        padding-top: 20px;
        border-top: 1px solid #eee;
    }

    .url-label {
        margin: 0 0 10px 0;
        color: #666;
        font-size: 0.9rem;
    }

    .url-container {
        display: flex;
        align-items: center;
        background: #f8f9fa;
        border-radius: 8px;
        padding: 10px;
        gap: 10px;
    }

    .url-text {
        flex: 1;
        font-size: 0.85rem;
        color: #333;
        word-break: break-all;
        line-height: 1.3;
    }

    .copy-button {
        background: #007bff;
        border: none;
        border-radius: 6px;
        padding: 8px 12px;
        color: white;
        cursor: pointer;
        font-size: 1rem;
        transition: background-color 0.2s;
    }

    .copy-button:hover {
        background: #0056b3;
    }

    @media (max-width: 768px) {
        .content-container {
            grid-template-columns: 1fr;
            gap: 20px;
        }

        .model-section {
            position: relative;
            order: 1;
        }

        .info-section {
            order: 2;
        }

        .model-space {
            height: 300px;
        }

        .dish-title {
            font-size: 2rem;
        }

        .dish-price {
            font-size: 1.6rem;
        }

        .qr-popup {
            padding: 20px;
            margin: 20px;
        }

        .url-text {
            font-size: 0.8rem;
        }
    }
</style>
