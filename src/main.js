import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="romantic-page">
    <header class="love-header">
      <span class="love-mark" aria-hidden="true">♥</span>
      <p>Um presente</p>
      <h1>Para você, minha princesa</h1>
    </header>

    <section class="flower-card" aria-labelledby="flower-title">
      <model-viewer
        id="flowerModel"
        class="flower-viewer"
        src="https://favlbdmmpyeubdfdjrpk.supabase.co/storage/v1/object/public/ar-models/rose_colorida.glb"
        ios-src="https://favlbdmmpyeubdfdjrpk.supabase.co/storage/v1/object/public/ar-models/rose_colorida.usdz"
        alt="Flor em modelo 3D"
        camera-controls
        touch-action="pan-y"
        shadow-intensity="1"
        exposure="1"
        environment-image="neutral"
        camera-orbit="0deg 75deg 105%"
        interaction-prompt="auto"
        loading="eager"
        ar
        ar-modes="scene-viewer webxr quick-look"
        ar-scale="fixed"
        ar-placement="floor"
      ></model-viewer>

      <div class="flower-message">
        <span class="flower-eyebrow">Com todo meu carinho</span>
        <h2 id="flower-title"></h2>
        <p>
            Quero que você saiba que, entre todas as flores que já te dei e ainda vou te dar, você sempre será a mais linda delas.
        </p>
      </div>
    </section>

    <div class="actions">
      <button id="viewInArButton" class="ar-button" type="button" disabled>
        Colocar flor na mesa
      </button>
      <p id="arStatus" class="ar-status" role="status">
        Preparando o hamburguer...
      </p>

      <button
        id="resetModelButton"
        class="reset-button"
        type="button"
      >
        ↻ Ver flor novamente
      </button>
    </div>

    <footer>
      <span aria-hidden="true"></span>
    </footer>
  </main>
`

const flowerModel = document.querySelector('#flowerModel')
const viewInArButton = document.querySelector('#viewInArButton')
const resetModelButton = document.querySelector('#resetModelButton')
const arStatus = document.querySelector('#arStatus')

flowerModel.addEventListener('load', () => {
  viewInArButton.disabled = false
  arStatus.textContent = 'Toque no botão e aponte a câmera para uma superfície.'
})

flowerModel.addEventListener('error', () => {
  viewInArButton.disabled = true
  arStatus.textContent = 'Não foi possível carregar a flor. Atualize a página.'
})

viewInArButton.addEventListener('click', () => {
  if (!flowerModel.canActivateAR) {
    arStatus.textContent =
      'Abra este link em um celular compatível com realidade aumentada.'
    return
  }

  flowerModel.activateAR()
})

resetModelButton.addEventListener('click', () => {
  flowerModel.cameraOrbit = '0deg 75deg 105%'
  flowerModel.fieldOfView = 'auto'
})
