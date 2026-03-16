// ============================================
// KONFIGURASI BOT TIO OFFICIAL PREMIUM
// ============================================

module.exports = {
    // Token dari @BotFather - WAJIB GANTI DENGAN TOKEN LO!
    BOT_TOKEN: "YOUR_BOT_TOKEN_HERE",
    
    // ID Telegram admin (dari @userinfobot) - WAJIB GANTI!
    ADMIN_ID: "YOUR_ADMIN_ID_HERE",
    
    // Multiple admins
    ADMINS: ["YOUR_ADMIN_ID_HERE"],
    
    // Nama bot
    BOT_NAME: "🔥 TIO OFFICIAL PREMIUM",
    
    // Versi
    VERSION: "2.0.0",
    
    // Developer
    DEV: "Tio Official",
    
    // Enable debug mode
    DEBUG: false,
    
    // Database file
    DATA_FILE: "./data.json",
    
    // Server port
    PORT: process.env.PORT || 3000,
    
    // Check if user is admin
    isAdmin: function(userId) {
        return this.ADMINS.includes(userId.toString());
    }
};