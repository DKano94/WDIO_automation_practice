import BasePage from './../pages/base.page.js';
import InputFieldsComponent from './../components/input_fields/input_fields.component.js';

class InputFieldsPage extends BasePage{
    constructor(){
        super('input-fields')
    }

    get inputMovieName(){
        return InputFieldsComponent.inputMovieName;
    }

    get inputAppendText(){
        return InputFieldsComponent.inputAppendText;
    }

    get submitButton(){
        return InputFieldsComponent.submitButton;
    }

    get resultText(){
        return InputFieldsComponent.resultText;
    }

    async typeMovieName(movieName){
        await this.inputMovieName.waitForDisplayed();
        await this.inputMovieName.setValue(movieName);
    }

    async clickSubmitButton(){
        await this.submitButton.waitForClickable();
        await this.submitButton.click();
    }

    async getMovieName(){
        await this.resultText.waitForDisplayed();
        return await this.resultText.getText();
    }

}
export default new InputFieldsPage();