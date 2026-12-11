import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
import { getKernel } from '@code-202/kernel';
import CustomizeType from './customize-type.js';
class Customize extends React.Component {
    store;
    constructor(props) {
        super(props);
        this.store = getKernel().container.get('cookie-consent');
    }
    render() {
        const types = this.store.types;
        return _jsx(_Fragment, { children: types.map((type) => (_jsx(CustomizeType, { type: type, store: this.store }, type.id))) });
    }
}
export default observer(Customize);
//# sourceMappingURL=customize.js.map