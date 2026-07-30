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
});