import BasePage from './../pages/base.page.js';
import ButtonsComponent from './../components/buttons/buttons.component.js';

class ButtonsPage extends BasePage{
    constructor(){
        super('buttons')
    }

    get homeButton(){
        return ButtonsComponent.homeButton;
    }
    get resultText(){
        return ButtonsComponent.resultText;
    }

    async clickHomeButton(){
        await this.homeButton.waitForClickable();
        await this.homeButton.click();
    }

}
export default new ButtonsPage();