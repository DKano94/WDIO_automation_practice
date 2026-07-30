import InputFieldsPage from '../../po/pages/input_fields.page.js';

const movieName = 'Inglorious Basterds';

describe('Input Fields Test suite 1', () => {

    beforeEach( async () => {
       await InputFieldsPage.open();
    })

    it('INP_001: Text can be typed into an input field', async() => {
        await InputFieldsPage.typeMovieName(movieName);
        const inputValue = await InputFieldsPage.inputMovieName.getValue();
        await expect(inputValue).toEqual(movieName);
    })

    it('INP_002: Submitting the typed value updates the result', async() => {
        await InputFieldsPage.typeMovieName(movieName);
        await InputFieldsPage.clickSubmitButton();
        const result = await InputFieldsPage.getMovieName();
        await expect(result).toContain(movieName);
    })

});