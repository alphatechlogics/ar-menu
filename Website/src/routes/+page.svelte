<script>
    import { base } from "$app/paths";
</script>

<div class="home-container">
    <div class="hero-section">
        <div class="hero-content">
            <h1 class="restaurant-title">🍽️ AR Bistro</h1>
            <p class="restaurant-tagline">Experience dining in a new dimension</p>
            <p class="restaurant-description">
                Welcome to AR Bistro, where culinary artistry meets cutting-edge technology. 
                Explore our menu in stunning 3D and experience your favorite dishes in augmented reality 
                before they arrive at your table. Every dish tells a story, and now you can see it unfold 
                in ways never before possible.
            </p>
            
            <div class="cta-buttons">
                <a href="{base}/menu" class="menu-button primary">
                    📱 View Our Menu
                </a>
                <button class="about-button secondary">
                    ℹ️ Learn More
                </button>
            </div>
        </div>
        
        <div class="hero-image">
            <div class="feature-card">
                <h3>🥽 AR Experience</h3>
                <p>View dishes in 3D and AR before ordering</p>
            </div>
            <div class="feature-card">
                <h3>👨‍🍳 Fresh Ingredients</h3>
                <p>Locally sourced, expertly prepared</p>
            </div>
            <div class="feature-card">
                <h3>🌟 Innovation</h3>
                <p>Technology meets traditional cooking</p>
            </div>
        </div>
    </div>
    
    <div class="highlights-section">
        <h2>Why Choose AR Bistro?</h2>
        <div class="highlights-grid">
            <div class="highlight-card">
                <div class="highlight-icon">🎯</div>
                <h3>Interactive Menu</h3>
                <p>See exactly what you're ordering with our 3D menu visualization</p>
            </div>
            <div class="highlight-card">
                <div class="highlight-icon">📱</div>
                <h3>AR Technology</h3>
                <p>Experience dishes in augmented reality right from your phone</p>
            </div>
            <div class="highlight-card">
                <div class="highlight-icon">⭐</div>
                <h3>Premium Quality</h3>
                <p>Every dish crafted with the finest ingredients and attention to detail</p>
            </div>
        </div>
    </div>
</div>

<style>
    .home-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
    }

    .hero-section {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 40px;
        align-items: center;
        margin-bottom: 60px;
        min-height: 500px;
    }

    .hero-content {
        padding: 20px 0;
    }

    .restaurant-title {
        font-size: 3.5rem;
        font-weight: bold;
        color: #333;
        margin: 0 0 10px 0;
        line-height: 1.1;
    }

    .restaurant-tagline {
        font-size: 1.3rem;
        color: #667eea;
        font-weight: 600;
        margin: 0 0 20px 0;
    }

    .restaurant-description {
        font-size: 1.1rem;
        color: #666;
        line-height: 1.6;
        margin: 0 0 30px 0;
    }

    .cta-buttons {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
    }

    .menu-button, .about-button {
        padding: 16px 28px;
        border-radius: 12px;
        font-size: 1.1rem;
        font-weight: bold;
        text-decoration: none;
        border: none;
        cursor: pointer;
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .menu-button.primary {
        background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
        color: white;
    }

    .about-button.secondary {
        background: white;
        color: #667eea;
        border: 2px solid #667eea;
    }

    .menu-button:hover, .about-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .hero-image {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .feature-card {
        background: white;
        padding: 25px;
        border-radius: 16px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .feature-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    }

    .feature-card h3 {
        margin: 0 0 8px 0;
        font-size: 1.2rem;
        color: #333;
    }

    .feature-card p {
        margin: 0;
        color: #666;
        font-size: 0.95rem;
        line-height: 1.4;
    }

    .highlights-section {
        text-align: center;
    }

    .highlights-section h2 {
        font-size: 2.5rem;
        color: #333;
        margin: 0 0 40px 0;
    }

    .highlights-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 30px;
    }

    .highlight-card {
        background: white;
        padding: 40px 30px;
        border-radius: 20px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .highlight-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
    }

    .highlight-icon {
        font-size: 3rem;
        margin-bottom: 20px;
    }

    .highlight-card h3 {
        font-size: 1.4rem;
        color: #333;
        margin: 0 0 15px 0;
    }

    .highlight-card p {
        color: #666;
        font-size: 1rem;
        line-height: 1.5;
        margin: 0;
    }

    @media (max-width: 768px) {
        .hero-section {
            grid-template-columns: 1fr;
            gap: 30px;
            text-align: center;
        }

        .restaurant-title {
            font-size: 2.8rem;
        }

        .restaurant-tagline {
            font-size: 1.1rem;
        }

        .restaurant-description {
            font-size: 1rem;
        }

        .cta-buttons {
            justify-content: center;
        }

        .menu-button, .about-button {
            padding: 14px 24px;
            font-size: 1rem;
        }

        .highlights-section h2 {
            font-size: 2rem;
        }

        .highlights-grid {
            grid-template-columns: 1fr;
            gap: 20px;
        }

        .highlight-card {
            padding: 30px 20px;
        }
    }
</style>
