import ButtonsPage from '../../po/pages/buttons.page.js';


describe('Buttons Test suite 1', () => {

    beforeEach( async () => {
       await ButtonsPage.open();
    })

    it('BTN_001: Button is clickable and triggers its action', async() => {
        await ButtonsPage.clickHomeButton();
        await ButtonsPage.resultText.waitForDisplayed();
        const result = await ButtonsPage.resultText.getText();
        await expect(result).toContain('Home');
    })

    it('BTN_002: Button displays the correct label text', async() => {
        await ButtonsPage.homeButton.waitForDisplayed();
        const result = await ButtonsPage.homeButton.getText();
        await expect(result).toBe('Go To Home');
    })

    it('BTN_003: Single click triggers the correct action', async() => {
        const result = await ButtonsPage.resultText.getText();
        await ButtonsPage.clickFindLocationButton();
        await ButtonsPage.resultLocationText.waitForDisplayed();
        const displayedLocation = await ButtonsPage.getDisplayedLocation();
        const actualLocation = await ButtonsPage.findLocationButton.getLocation();
        await expect(displayedLocation.x).toBe(Math.round(actualLocation.x));
        await expect(displayedLocation.y).toBe(Math.round(actualLocation.y));
        await expect(result).toBe(await ButtonsPage.resultText.getText());    
    })

    it('BTN_007: Enabled button reports an enabled state', async() => {
        await ButtonsPage.homeButton.waitForDisplayed();
        await expect(await ButtonsPage.homeButton.isEnabled()).toBe(true);
        await expect(await ButtonsPage.homeButton.getAttribute('disabled')).toBe(null);
    })
});