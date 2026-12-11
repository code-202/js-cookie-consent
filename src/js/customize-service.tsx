import * as React from 'react'
import { observer } from 'mobx-react'
import { Store } from './store.js'
import { ServiceInformations } from './service.js'

export interface Props {
    store: Store
    service: ServiceInformations
}

export interface State {

}

class CustomizeService extends React.Component<Props, State> {
    render(): React.ReactNode {

        const { service } = this.props

        return <>
            <div className={this.getMainClassName(service)}>
                {this.renderName(service)}
                <div>
                    {service.needConsent ? (
                        <>
                            {this.renderBtnAccept(service)}
                            {this.renderBtnDecline(service)}
                        </>
                    ) : (this.renderNoNeedConsent(service))}
                </div>
            </div>
        </>
    }

    protected getMainClassName(service: ServiceInformations): string {
        return ''
    }

    protected renderName(service: ServiceInformations): React.ReactNode {
        return <span>{service.id} ({service.cookies?.join(', ')})</span>
    }

    protected renderBtnAccept(service: ServiceInformations): React.ReactNode {
        return <button
            onClick={() => this.props.store.accept(service.id)}
        >
            Accept
        </button>
    }

    protected renderBtnDecline(service: ServiceInformations): React.ReactNode {
        return <button
            onClick={() => this.props.store.decline(service.id)}
        >
            Decline
        </button>
    }

    protected renderNoNeedConsent(service: ServiceInformations): React.ReactNode {
        return 'Required'
    }
}

export default observer(CustomizeService)
