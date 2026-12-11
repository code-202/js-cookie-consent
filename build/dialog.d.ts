import * as React from 'react';
import { Store } from './store.js';
export interface Props {
    storeId?: string;
}
export interface State {
}
declare class Dialog extends React.Component<Props, State> {
    protected store: Store;
    constructor(props: Props);
    render(): React.ReactNode;
    protected renderTitle(): React.ReactNode;
    protected renderBtnAcceptAll(): React.ReactNode;
    protected renderBtnDeclineAll(): React.ReactNode;
    protected renderBtnCustomize(): React.ReactNode;
    protected renderBtnClose(): React.ReactNode;
    protected renderChoice(): React.ReactNode;
}
declare const _default: typeof Dialog;
export default _default;
//# sourceMappingURL=dialog.d.ts.map