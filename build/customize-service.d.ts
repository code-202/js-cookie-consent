import * as React from 'react';
import { Store } from './store.js';
import { ServiceInformations } from './service.js';
export interface Props {
    store: Store;
    service: ServiceInformations;
}
export interface State {
}
declare class CustomizeService extends React.Component<Props, State> {
    render(): React.ReactNode;
    protected getMainClassName(service: ServiceInformations): string;
    protected renderName(service: ServiceInformations): React.ReactNode;
    protected renderBtnAccept(service: ServiceInformations): React.ReactNode;
    protected renderBtnDecline(service: ServiceInformations): React.ReactNode;
    protected renderNoNeedConsent(service: ServiceInformations): React.ReactNode;
}
declare const _default: typeof CustomizeService;
export default _default;
//# sourceMappingURL=customize-service.d.ts.map