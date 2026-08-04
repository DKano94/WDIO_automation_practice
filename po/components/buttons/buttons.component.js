class ButtonsComponent {

    get homeButton() {
        return $('[data-testid="btn-navigate-home"]');
    }

    get resultText(){
        return $('[data-testid="result-s01"]');
    }

    get findLocationButton(){
        return $('[data-testid="btn-get-coordinates"]');
    }

    get resultLocationText(){
        return $('[data-testid="result-s02"]');
    }
}

export default new ButtonsComponent();