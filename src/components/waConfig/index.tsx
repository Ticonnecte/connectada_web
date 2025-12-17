import { Fragment, useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../../app/store/hooks"
import { actions } from "../../app/store/rootReducer"
import { LoadingContainer } from "../../components/boardPanel/styled"
import { CircularProgress, IconButton, Typography } from "@mui/material"
import { PhonelinkErase, PhonelinkSetup } from "@mui/icons-material"


export interface WhatsAppConfigProps {
  timerStep: number
  timerTimeout: number
}

export function WhatsAppConfig(props : WhatsAppConfigProps)  {

  const dispatch = useAppDispatch()
  const connected = useAppSelector(state => (state.wa.qrCode?.connected || state.wa?.isConnected) ?? false)
  const base64 = useAppSelector(state => state.wa.qrCode?.value ?? '')
  const loading = useAppSelector(state => (state.wa?.qrCodeLoading || state?.wa.disconnectLoading) ?? false)
  const [timer, setTimer] = useState<number | undefined>(undefined)
  const [qrCodeBase64, setQrCodeBase64] = useState('')
  const [timerId, setTimerId] = useState<number>(0)

  useEffect(() =>   {
    const verifyConnection = async () => {
      debugger
      const isConnected = await dispatch(actions.wa.isConnected({}))
      setTimer(isConnected.payload ? 1 : 0)
    }
    verifyConnection()
    return () => {
      dispatch(actions.wa.clear())
    }
  }, [])

  useEffect(() => {
    dispatch(actions.notification.clear())
    if (connected) {
      setQrCodeBase64('')
    }
    else  {
      setQrCodeBase64(base64)
    }
  }, [connected, base64])

  useEffect(() => {
    if (timer === undefined) return
    if (timer >= 0 && timer < props.timerTimeout && qrCodeBase64.length === 0) {
      connect()
    }
    if (timer >= props.timerTimeout) {
      dispatch(actions.wa.clearCustom('qrCode'))
      dispatch(actions.wa.isConnected({}))
      console.log(new Date(), 'Verificando se está conectado...')
    }
    setTimerId(
      setTimeout(() => {
        setTimer(timer + props.timerStep)
      }, props.timerStep * 1000)
    )
  }, [timer])

  const connect = () => {
    if (connected) return
    if (timerId > 0) {
      clearTimeout(timerId)
      setTimerId(0)
    }
    setQrCodeBase64('')
    dispatch(actions.wa.getQrCode({}))
    dispatch(actions.notification.show({message: 'Obtendo QR-Code...', type: 'info'}))
  }

  const disconnect = async () => {
    if (!connected) return
    dispatch(actions.wa.disconnect({}))
    dispatch(actions.notification.show({message: 'Desconectando do WhatsApp...', type: 'info'}))
  }

  return (
    <Fragment>
      <div>
        {(loading || timer == undefined) && 
          <LoadingContainer>
            <CircularProgress color="inherit" size={25} />
          </LoadingContainer>
        }
        {!connected && !loading && qrCodeBase64 && qrCodeBase64.startsWith('data:image/png;base64') &&
          <img
              src={qrCodeBase64}
          />
        }
      </div>
      <div>
        {timer != undefined && !connected && !loading && qrCodeBase64 === '' &&
          <IconButton
              onClick={(event => {
                event.preventDefault()
                setTimer(0)
              })}
          >
            <PhonelinkSetup />
            <Typography variant="h6" component="h3">
                Conectar WhatsApp
            </Typography>
          </IconButton>
        }
        {timer != undefined && connected && !loading && 
          <IconButton
            onClick={(event => {
              event.preventDefault()
              disconnect()
            })}
          >
            <PhonelinkErase />
            <Typography variant="h6" component="h3">
                Desconectar WhatsApp
            </Typography>
          </IconButton>
        }
      </div>
    </Fragment>
  )

}