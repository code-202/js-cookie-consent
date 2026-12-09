"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const React = __importStar(require("react"));
const mobx_react_1 = require("mobx-react");
const customize_service_1 = __importDefault(require("./customize-service"));
class CustomizeType extends React.Component {
    render() {
        const { store, type } = this.props;
        return (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: this.getMainClassName(type), children: [(0, jsx_runtime_1.jsxs)("div", { children: [this.renderBtnExpand(type), this.renderName(type)] }), (0, jsx_runtime_1.jsx)("div", { children: type.needConsent ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [this.renderBtnAcceptAll(type), this.renderBtnDeclineAll(type)] })) : (this.renderNoNeedConsent(type)) })] }), this.renderList(type)] });
    }
    getMainClassName(type) {
        return '';
    }
    renderName(type) {
        return type.id;
    }
    renderBtnExpand(type) {
        return (0, jsx_runtime_1.jsx)("button", { onClick: () => this.props.store.toggleType(type.id), children: "+" });
    }
    renderBtnAcceptAll(type) {
        return (0, jsx_runtime_1.jsx)("button", { onClick: () => this.props.store.acceptType(type.id), children: "Accept all" });
    }
    renderBtnDeclineAll(type) {
        return (0, jsx_runtime_1.jsx)("button", { onClick: () => this.props.store.declineType(type.id), children: "Decline all" });
    }
    renderNoNeedConsent(type) {
        return 'Required';
    }
    renderList(type) {
        if (!type.expanded) {
            return null;
        }
        return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: type.services.map((service) => ((0, jsx_runtime_1.jsx)(customize_service_1.default, { service: service, store: this.props.store }, service.id))) });
    }
}
exports.default = (0, mobx_react_1.observer)(CustomizeType);
//# sourceMappingURL=customize-type.js.map