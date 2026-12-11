import * as React from 'react'
import { observer } from 'mobx-react'
import { Store, TypeOptions } from './store.js'
import { ServiceInformations } from './service.js'
import CustomizeService from './customize-service.js'

export interface Props {
    store: Store
    type: TypeOptions
}

export interface State {

}

class CustomizeType extends React.Component<Props, State> {
    render(): React.ReactNode {

        const { store, type } = this.props

        return <>
            <div className={this.getMainClassName(type)}>
                <div>
                    {this.renderBtnExpand(type)}
                    {this.renderName(type)}
                </div>
                <div>
                    {type.needConsent ? (
                        <>
                            {this.renderBtnAcceptAll(type)}
                            {this.renderBtnDeclineAll(type)}
                        </>
                    ) : (this.renderNoNeedConsent(type))}
                </div>
            </div>
            {this.renderList(type)}
        </>
    }

    protected getMainClassName(type: TypeOptions): string {
        return ''
    }

    protected renderName(type: TypeOptions): React.ReactNode {
        return type.id
    }

    protected renderBtnExpand(type: TypeOptions): React.ReactNode {
        return <button
            onClick={() => this.props.store.toggleType(type.id)}
        >
            +
        </button>
    }

    protected renderBtnAcceptAll(type: TypeOptions): React.ReactNode {
        return <button
            onClick={() => this.props.store.acceptType(type.id)}
        >
            Accept all
        </button>
    }

    protected renderBtnDeclineAll(type: TypeOptions): React.ReactNode {
        return <button
            onClick={() => this.props.store.declineType(type.id)}
        >
            Decline all
        </button>
    }

    protected renderNoNeedConsent(type: TypeOptions): React.ReactNode {
        return 'Required'
    }


    protected renderList(type: TypeOptions): React.ReactNode {
        if (!type.expanded) {
            return null
        }

        return <>
            {type.services.map((service: ServiceInformations) => (
                <CustomizeService key={service.id} service={service} store={this.props.store} />
            ))}
        </>
    }
}

export default observer(CustomizeType)
