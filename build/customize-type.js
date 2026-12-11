import { jsxs as _jsxs, Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
import CustomizeService from './customize-service.js';
class CustomizeType extends React.Component {
    render() {
        const { store, type } = this.props;
        return _jsxs(_Fragment, { children: [_jsxs("div", { className: this.getMainClassName(type), children: [_jsxs("div", { children: [this.renderBtnExpand(type), this.renderName(type)] }), _jsx("div", { children: type.needConsent ? (_jsxs(_Fragment, { children: [this.renderBtnAcceptAll(type), this.renderBtnDeclineAll(type)] })) : (this.renderNoNeedConsent(type)) })] }), this.renderList(type)] });
    }
    getMainClassName(type) {
        return '';
    }
    renderName(type) {
        return type.id;
    }
    renderBtnExpand(type) {
        return _jsx("button", { onClick: () => this.props.store.toggleType(type.id), children: "+" });
    }
    renderBtnAcceptAll(type) {
        return _jsx("button", { onClick: () => this.props.store.acceptType(type.id), children: "Accept all" });
    }
    renderBtnDeclineAll(type) {
        return _jsx("button", { onClick: () => this.props.store.declineType(type.id), children: "Decline all" });
    }
    renderNoNeedConsent(type) {
        return 'Required';
    }
    renderList(type) {
        if (!type.expanded) {
            return null;
        }
        return _jsx(_Fragment, { children: type.services.map((service) => (_jsx(CustomizeService, { service: service, store: this.props.store }, service.id))) });
    }
}
export default observer(CustomizeType);
//# sourceMappingURL=customize-type.js.map