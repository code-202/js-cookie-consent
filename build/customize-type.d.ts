import * as React from 'react';
import { Store, TypeOptions } from './store.js';
export interface Props {
    store: Store;
    type: TypeOptions;
}
export interface State {
}
declare class CustomizeType extends React.Component<Props, State> {
    render(): React.ReactNode;
    protected getMainClassName(type: TypeOptions): string;
    protected renderName(type: TypeOptions): React.ReactNode;
    protected renderBtnExpand(type: TypeOptions): React.ReactNode;
    protected renderBtnAcceptAll(type: TypeOptions): React.ReactNode;
    protected renderBtnDeclineAll(type: TypeOptions): React.ReactNode;
    protected renderNoNeedConsent(type: TypeOptions): React.ReactNode;
    protected renderList(type: TypeOptions): React.ReactNode;
}
declare const _default: typeof CustomizeType;
export default _default;
//# sourceMappingURL=customize-type.d.ts.map