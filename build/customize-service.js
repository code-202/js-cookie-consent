import { Fragment as _Fragment, jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
class CustomizeService extends React.Component {
    render() {
        const { service } = this.props;
        return _jsx(_Fragment, { children: _jsxs("div", { className: this.getMainClassName(service), children: [this.renderName(service), _jsx("div", { children: service.needConsent ? (_jsxs(_Fragment, { children: [this.renderBtnAccept(service), this.renderBtnDecline(service)] })) : (this.renderNoNeedConsent(service)) })] }) });
    }
    getMainClassName(service) {
        return '';
    }
    renderName(service) {
        return _jsxs("span", { children: [service.id, " (", service.cookies?.join(', '), ")"] });
    }
    renderBtnAccept(service) {
        return _jsx("button", { onClick: () => this.props.store.accept(service.id), children: "Accept" });
    }
    renderBtnDecline(service) {
        return _jsx("button", { onClick: () => this.props.store.decline(service.id), children: "Decline" });
    }
    renderNoNeedConsent(service) {
        return 'Required';
    }
}
export default observer(CustomizeService);
//# sourceMappingURL=customize-service.js.map