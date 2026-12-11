import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
import { getKernel } from '@code-202/kernel';
import Customize from './customize.js';
class Dialog extends React.Component {
    store;
    constructor(props) {
        super(props);
        this.store = getKernel().container.get(props.storeId !== undefined ? props.storeId : 'cookie-consent');
    }
    render() {
        if (!this.store.dialogIsOpened) {
            return null;
        }
        return _jsxs(_Fragment, { children: [this.renderTitle(), _jsx(Customize, {}), this.renderChoice(), this.renderBtnClose()] });
    }
    renderTitle() {
        return this.store.newServiceSinceLastConsent ? 'New cookie from last consent !' : 'Cookie Consent ?';
    }
    renderBtnAcceptAll() {
        return _jsx("button", { onClick: () => this.store.acceptAll(), children: "Accept all" });
    }
    renderBtnDeclineAll() {
        return _jsx("button", { onClick: () => this.store.declineAll(), children: "Decline all" });
    }
    renderBtnCustomize() {
        return _jsx("button", { onClick: () => this.store.toggleCustomize(), children: "Customize" });
    }
    renderBtnClose() {
        if (!this.store.customizing) {
            return null;
        }
        return _jsx("button", { onClick: () => this.store.isClosable ? this.store.toggleDialog() : this.store.toggleCustomize(), children: "Close" });
    }
    renderChoice() {
        if (this.store.customizing) {
            return null;
        }
        return _jsxs("div", { children: [this.renderBtnAcceptAll(), this.renderBtnDeclineAll(), this.store.isCustomizable && (this.renderBtnCustomize())] });
    }
}
export default observer(Dialog);
//# sourceMappingURL=dialog.js.map