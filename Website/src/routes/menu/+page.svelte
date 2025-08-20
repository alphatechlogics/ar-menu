<script lang="ts">
    import { onMount } from "svelte";
    import { browser } from "$app/environment";
    
    export let data;
    
    let showQROverlay = false;
    let currentUrl = "";
    
    onMount(() => {
        if (browser) {
            currentUrl = window.location.href;
        }
    });
    
    function shareMenu() {
        if (browser) {
            showQROverlay = true;
        }
    }
    
    function closeQROverlay() {
        showQROverlay = false;
    }
    
    function copyToClipboard() {
        if (browser && navigator.clipboard) {
            navigator.clipboard.writeText(currentUrl).then(() => {
                alert('URL copied to clipboard!');
            }).catch(() => {
                alert('Failed to copy URL');
            });
        }
    }
</script>

<div class="menu-container">
    <div class="menu-header">
        <h1>Our Menu</h1>
        <button class="share-button" on:click={shareMenu}>
            🔗 Share Menu
        </button>
    </div>
    <div class="menu-grid">
        {#each data.entries as entry}
            <a href={entry.url} class="dish-card">
                <div class="dish-image">
                    {#if entry.image}
                        <img src="/images/{entry.image}" alt={entry.name} />
                    {:else}
                        <div class="placeholder-image">
                            <span>🍽️</span>
                        </div>
                    {/if}
                </div>
                <div class="dish-info">
                    <h3 class="dish-name">{entry.name}</h3>
                    <p class="dish-price">{entry.price}</p>
                    {#if entry.description}
                        <p class="dish-description">{entry.description}</p>
                    {/if}
                </div>
            </a>
        {/each}
    </div>
</div>

<!-- QR Code Overlay for Menu Sharing -->
{#if showQROverlay}
    <div class="qr-overlay" on:click={closeQROverlay} on:keydown={(e) => e.key === 'Escape' && closeQROverlay()}>
        <div class="qr-popup" on:click|stopPropagation>
            <button class="close-button" on:click={closeQROverlay}>×</button>
            
            <div class="qr-content">
                <h3>🍽️ Share Our Menu</h3>
                <p class="qr-instructions">Scan this QR code to share our delicious menu with friends and family</p>
                
                <div class="qr-code-container">
                    <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data={encodeURIComponent(currentUrl)}" 
                        alt="QR Code for menu"
                        class="qr-code-image"
                    />
                </div>
                
                <div class="url-section">
                    <p class="url-label">Or share this link:</p>
                    <div class="url-container">
                        <span class="url-text">{currentUrl}</span>
                        <button class="copy-button" on:click={copyToClipboard} title="Copy to clipboard">
                            📋
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
{/if}

<style>
    .menu-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
    }

    .menu-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
    }

    h1 {
        color: #333;
        font-size: 2.5rem;
        margin: 0;
    }

    .share-button {
        background: linear-gradient(45deg, #ff6b6b 0%, #ee5a52 100%);
        color: white;
        border: none;
        border-radius: 12px;
        padding: 12px 20px;
        font-size: 1rem;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .share-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
    }

    .menu-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
    }

    .dish-card {
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        text-decoration: none;
        color: inherit;
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .dish-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    }

    .dish-image {
        height: 200px;
        overflow: hidden;
        background: #f5f5f5;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .dish-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .placeholder-image {
        font-size: 4rem;
        color: #ccc;
    }

    .dish-info {
        padding: 20px;
    }

    .dish-name {
        margin: 0 0 8px 0;
        font-size: 1.4rem;
        font-weight: bold;
        color: #333;
    }

    .dish-price {
        margin: 0 0 12px 0;
        font-size: 1.3rem;
        font-weight: bold;
        color: #e74c3c;
    }

    .dish-description {
        margin: 0;
        color: #666;
        font-size: 0.95rem;
        line-height: 1.4;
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
        .menu-header {
            flex-direction: column;
            gap: 15px;
            text-align: center;
        }

        h1 {
            font-size: 2rem;
        }

        .share-button {
            font-size: 0.9rem;
            padding: 10px 16px;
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
