<script lang="ts">
    import "../global.css";
    import { base } from "$app/paths";
    import { page } from "$app/stores";
    
    $: isHomePage = $page.route.id === '/';
</script>

<div class="app">
    <nav class="navigation">
        <div class="nav-container">
            <div class="nav-brand">
                <a href="{base}/">
                    <span class="brand-icon">🍽️</span>
                    <span class="brand-text">AR Bistro</span>
                </a>
            </div>
            <div class="nav-links">
                <a href="{base}/" class="nav-link" class:active={isHomePage}>
                    🏠 Home
                </a>
                <a href="{base}/menu" class="nav-link" class:active={!isHomePage}>
                    📱 Menu
                </a>
            </div>
        </div>
    </nav>
    <main>
        <slot />
    </main>
</div>

<style>
    .app {
        min-height: 100vh;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        display: flex;
        flex-direction: column;
    }

    .navigation {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        position: sticky;
        top: 0;
        z-index: 1000;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .nav-container {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 20px;
    }

    .nav-brand a {
        display: flex;
        align-items: center;
        text-decoration: none;
        color: #333;
        font-weight: bold;
        font-size: 1.3rem;
    }

    .brand-icon {
        font-size: 1.8rem;
        margin-right: 8px;
    }

    .brand-text {
        background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    .nav-links {
        display: flex;
        gap: 15px;
    }

    .nav-link {
        text-decoration: none;
        color: #666;
        font-weight: 600;
        padding: 10px 20px;
        border-radius: 25px;
        transition: all 0.3s ease;
        font-size: 1rem;
    }

    .nav-link:hover {
        color: #667eea;
        background: rgba(102, 126, 234, 0.1);
        transform: translateY(-2px);
    }

    .nav-link.active {
        color: white;
        background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    main {
        flex: 1;
        padding: 20px 0;
    }

    @media (max-width: 768px) {
        .nav-container {
            padding: 12px 15px;
        }

        .nav-brand a {
            font-size: 1.1rem;
        }

        .brand-icon {
            font-size: 1.5rem;
        }

        .nav-links {
            gap: 8px;
        }

        .nav-link {
            padding: 8px 16px;
            font-size: 0.9rem;
        }

        main {
            padding: 10px 0;
        }
    }

    @media (max-width: 480px) {
        .nav-container {
            flex-direction: column;
            gap: 15px;
            text-align: center;
        }

        .nav-links {
            justify-content: center;
        }
    }
</style>
