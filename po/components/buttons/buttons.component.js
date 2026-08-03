class ButtonsComponent {

    get homeButton() {
        return $('[data-testid="btn-navigate-home"]');
    }

    get resultText(){
        return $('[data-testid="result-s01"]');
    }
}

export default new ButtonsComponent();