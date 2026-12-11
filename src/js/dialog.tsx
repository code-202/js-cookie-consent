import * as React from 'react'
import { observer } from 'mobx-react'
import { Store } from './store.js'
import { getKernel } from '@code-202/kernel'
import Customize from './customize.js'

export interface Props {
    storeId?: string
}

export interface State {

}

class Dialog extends React.Component<Props, State> {
    protected store: Store

    constructor(props: Props) {
        super(props)

        this.store = getKernel().container.get(props.storeId !== undefined ? props.storeId : 'cookie-consent') as Store
    }

    render(): React.ReactNode {
        if (!this.store.dialogIsOpened) {
            return null
        }

        return <>
            {this.renderTitle()}

            <Customize />

            {this.renderChoice()}
            {this.renderBtnClose()}
        </>
    }

    protected renderTitle(): React.ReactNode {
        return this.store.newServiceSinceLastConsent ? 'New cookie from last consent !' : 'Cookie Consent ?'
    }

    protected renderBtnAcceptAll(): React.ReactNode {
        return <button
            onClick={() => this.store.acceptAll()}
        >
            Accept all
        </button>
    }

    protected renderBtnDeclineAll(): React.ReactNode {
        return <button
            onClick={() => this.store.declineAll()}
        >
            Decline all
        </button>
    }

    protected renderBtnCustomize(): React.ReactNode {
        return <button
            onClick={() => this.store.toggleCustomize()}
        >
            Customize
        </button>
    }

    protected renderBtnClose(): React.ReactNode {
        if (!this.store.customizing) {
            return null
        }

        return <button
            onClick={() => this.store.isClosable ? this.store.toggleDialog() : this.store.toggleCustomize()}
        >
            Close
        </button>
    }

    protected renderChoice(): React.ReactNode {
        if (this.store.customizing) {
            return null
        }

        return <div>
            {this.renderBtnAcceptAll()}
            {this.renderBtnDeclineAll()}

            {this.store.isCustomizable && (this.renderBtnCustomize())}
        </div>


    }
}

export default observer(Dialog)
