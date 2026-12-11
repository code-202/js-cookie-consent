import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
import { getKernel } from '@code-202/kernel';
export class Launcher extends React.Component {
    store;
    constructor(props) {
        super(props);
        this.store = getKernel().container.get(props.storeId !== undefined ? props.storeId : 'cookie-consent');
    }
    render() {
        if (!this.props.alwaysShown && this.store.noCookie !== false) {
            return null;
        }
        return _jsx(_Fragment, { children: _jsx("button", { className: this.props.className !== undefined ? this.props.className : 'm-1 border-0', onClick: () => this.store.toggleDialog(), children: this.props.content !== undefined ? this.props.content(this.store) : 'Manage cookie consent' }) });
    }
}
export default observer(Launcher);
//# sourceMappingURL=launcher.js.map