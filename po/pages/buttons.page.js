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

    get findLocationButton(){
        return ButtonsComponent.findLocationButton;
    }

    get resultLocationText(){
        return ButtonsComponent.resultLocationText;
    }

    async clickHomeButton(){
        await this.homeButton.waitForClickable();
        await this.homeButton.click();
    }

    async clickFindLocationButton(){
        await this.findLocationButton.waitForClickable();
        await this.findLocationButton.click();
    }

    /**
    * Returns the coordinates displayed in the result panel.
    *
    * @returns {{x: number, y: number}} The X and Y coordinates displayed in the UI.
    */
    async getDisplayedLocation(){
        const text = await this.resultLocationText.getText();
        const match = text.match(/X:\s*(\d+)px,\s*Y:\s*(\d+)px/);
        if (match) {
            return {
                x: Number(match[1]),
                y: Number(match[2])
            };
        }
        return null;
    }

}
export default new ButtonsPage();