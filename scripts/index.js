renderIndex();

function renderIndex() {
  
  document.querySelector('.js-confirmar-button')
    .addEventListener('click', () => {
      let html='';
      const qtdeForcasElement = document.querySelector('.js-qtde-forcas-input').value;

      const forcas = []

      for (let i = 1; i <= qtdeForcasElement; i++) {

        html += `
          <div class="forca-div js-forca-div">
            <p>F${i}x (N): </p>
            <input class="js-forca-${i}x">

            <p>F${i}y (N): </p>
            <input class="js-forca-${i}y">

            <p>Força F${i} (N): </p>
            <input class="js-forca-${i}">

            <p>Ângulo F${i}: </p>
            <input class="js-angulo-${i}">

            <button class="js-button"
            data-calcular-button="${i}">
              Calcular F${i}
            </button>
          </div>
        `;
      }

      html += `
      _________________________________________________________________________________________________________________________

        <div class="forca-div">
          <p>Rx (N): </p>
          <input class="js-rx-input">

          <p>Ry (N): </p>
          <input class="js-ry-input">

          <p>Fr (N): </p>
          <input class="js-forca-resultante-input">

          <p>Ângulo Fr: </p>
          <input class="js-angulo-resultante-input">
          
          <button class="js-resultante-button">Calcular Resultante</button>
        </div>
      `;
      
      document.querySelector('.js-forca-container')
        .innerHTML = html;

      document.querySelectorAll('.js-button')
        .forEach((button) => {
          button.addEventListener('click', () => {
            const calcularButton = button.dataset.calcularButton; 

            let forcaElement = document.querySelector(`.js-forca-${calcularButton}`).value;
            let xElement = document.querySelector(`.js-forca-${calcularButton}x`).value;
            let yElement = document.querySelector(`.js-forca-${calcularButton}y`).value;
            let anguloElement = document.querySelector(`.js-angulo-${calcularButton}`).value;


            // calculando com X e Y preenchidos
            if ((xElement !== 0 && xElement !== '') && (yElement !==0 && yElement !== '')) {
              forcaElement = (Math.sqrt((xElement * xElement) + (yElement * yElement))).toFixed(2);

              if (xElement < 0 && yElement < 0) {
                if (xElement <= yElement) {
                  anguloElement = (Math.atan(yElement / xElement) * (180 / Math.PI) + 180).toFixed(2);
                  
                } else if (yElement < xElement) {
                  anguloElement = (Math.atan(yElement / xElement) * (180 / Math.PI) + 180).toFixed(2);
                }

              } else {
                if (yElement <= xElement) {
                  anguloElement = (Math.asin(yElement / forcaElement) * (180 / Math.PI)).toFixed(2);
                  anguloElement < 0 ? anguloElement = Number(anguloElement) + 360 : Number(anguloElement)
                } else if (xElement < yElement) {
                  anguloElement = (Math.acos(xElement / forcaElement) * (180 / Math.PI)).toFixed(2);
                  anguloElement < 0 ? anguloElement = Number(anguloElement) + 360 : Number(anguloElement)
                }
              }
              
              document.querySelector(`.js-forca-${calcularButton}`).value = forcaElement;
              document.querySelector(`.js-angulo-${calcularButton}`).value = anguloElement;

              forcas.push({
                forca: Number(forcaElement),
                x: Number(xElement),
                y: Number(yElement),
                angulo: Number(anguloElement)
              });

              return;
            }

            // calculando com X e F preenchidos
            if ((xElement !== 0 && xElement !== '') && (forcaElement !==0 && forcaElement !== '')) {
              yElement = (Math.sqrt((forcaElement * forcaElement) - (xElement * xElement))).toFixed(2);

              if (xElement < 0 && yElement < 0) {
                if (xElement <= yElement) {
                  anguloElement = (Math.atan(yElement / xElement) * (180 / Math.PI) + 180).toFixed(2);
                  
                } else if (yElement < xElement) {
                  anguloElement = (Math.atan(yElement / xElement) * (180 / Math.PI) + 180).toFixed(2);
                }

              } else {
                if (yElement <= xElement) {
                  anguloElement = (Math.asin(yElement / forcaElement) * (180 / Math.PI)).toFixed(2);
                  anguloElement < 0 ? anguloElement = Number(anguloElement) + 360 : Number(anguloElement)
                } else if (xElement < yElement) {
                  anguloElement = (Math.acos(xElement / forcaElement) * (180 / Math.PI)).toFixed(2);
                  anguloElement < 0 ? anguloElement = Number(anguloElement) + 360 : Number(anguloElement)
                }
              }
              
              document.querySelector(`.js-forca-${calcularButton}y`).value = yElement;
              document.querySelector(`.js-angulo-${calcularButton}`).value = anguloElement;

              forcas.push({
                forca: Number(forcaElement),
                x: Number(xElement),
                y: Number(yElement),
                angulo: Number(anguloElement)
              });

              return;
            }

            // calculando com Y e F preenchidos
            if ((yElement !== 0 && yElement !== '') && (forcaElement !==0 && forcaElement !== '')) {
              xElement = (Math.sqrt((forcaElement * forcaElement) - (yElement * yElement))).toFixed(2);

              if (xElement < 0 && yElement < 0) {
                if (xElement <= yElement) {
                  anguloElement = (Math.atan(yElement / xElement) * (180 / Math.PI) + 180).toFixed(2);
                  
                } else if (yElement < xElement) {
                  anguloElement = (Math.atan(yElement / xElement) * (180 / Math.PI) + 180).toFixed(2);
                }

              } else {
                if (yElement <= xElement) {
                  anguloElement = (Math.asin(yElement / forcaElement) * (180 / Math.PI)).toFixed(2);
                  anguloElement < 0 ? anguloElement = Number(anguloElement) + 360 : Number(anguloElement)
                } else if (xElement < yElement) {
                  anguloElement = (Math.acos(xElement / forcaElement) * (180 / Math.PI)).toFixed(2);
                  anguloElement < 0 ? anguloElement = Number(anguloElement) + 360 : Number(anguloElement)
                }
              }
              
              document.querySelector(`.js-forca-${calcularButton}x`).value = xElement;
              document.querySelector(`.js-angulo-${calcularButton}`).value = anguloElement;

              forcas.push({
                forca: Number(forcaElement),
                x: Number(xElement),
                y: Number(yElement),
                angulo: Number(anguloElement)
              });

              return;
            }

            // calculando com F e angulo preenchidos
            if ((forcaElement !== 0 && forcaElement !== '') && (anguloElement !==0 && anguloElement !== '')) {
              xElement = (Math.cos(anguloElement * (Math.PI / 180)) * forcaElement).toFixed(2);
              yElement = (Math.sin(anguloElement * (Math.PI / 180)) * forcaElement).toFixed(2);

              document.querySelector(`.js-forca-${calcularButton}x`).value = xElement;
              document.querySelector(`.js-forca-${calcularButton}y`).value = yElement;

              forcas.push({
                forca: Number(forcaElement),
                x: Number(xElement),
                y: Number(yElement),
                angulo: Number(anguloElement)
              });
              
              return;
            }

            // calculando com X e angulo preenchidos
            if ((xElement !== 0 && xElement !== '') && (anguloElement !==0 && anguloElement !== '')) {
              forcaElement = (xElement / Math.cos(anguloElement * (Math.PI / 180))).toFixed(2);
              yElement = (Math.sin(anguloElement * (Math.PI / 180)) * forcaElement).toFixed(2);

              document.querySelector(`.js-forca-${calcularButton}`).value = forcaElement;
              document.querySelector(`.js-forca-${calcularButton}y`).value = yElement;

              forcas.push({
                forca: Number(forcaElement),
                x: Number(xElement),
                y: Number(yElement),
                angulo: Number(anguloElement)
              });
              
              return;
            }

            // calculando com Y e angulo preenchidos
            if ((yElement !== 0 && yElement !== '') && (anguloElement !==0 && anguloElement !== '')) {
              forcaElement = (yElement / Math.sin(anguloElement * (Math.PI / 180))).toFixed(2);
              xElement = (Math.cos(anguloElement * (Math.PI / 180)) * forcaElement).toFixed(2);

              document.querySelector(`.js-forca-${calcularButton}`).value = forcaElement;
              document.querySelector(`.js-forca-${calcularButton}x`).value = xElement;

              forcas.push({
                forca: Number(forcaElement),
                x: Number(xElement),
                y: Number(yElement),
                angulo: Number(anguloElement)
              });
              
              return;
            }

            forcas.push({
              forca: Number(forcaElement),
              x: Number(xElement),
              y: Number(yElement),
              angulo: Number(anguloElement)
            });
          });
        });

    document.querySelector('.js-resultante-button')
      .addEventListener('click', () => {
        let forcaResult = 0;
        let xResult = 0;
        let yResult = 0;
        let anguloResult = 0;

        forcas.forEach((obj) => {
          xResult += obj.x;
          yResult += obj.y;
        });

        forcaResult = Math.sqrt(xResult * xResult + yResult * yResult);

        if (xResult < 0 && yResult < 0) {
          if (xResult <= yResult) {
            anguloResult = (Math.atan(yResult / xResult) * (180 / Math.PI) + 180).toFixed(2);
            
          } else if (yResult < xResult) {
            anguloResult = (Math.atan(yResult / xResult) * (180 / Math.PI) + 180).toFixed(2);
          }

        } else {
          if (yResult <= xResult) {
            anguloResult = (Math.asin(yResult / forcaResult) * (180 / Math.PI)).toFixed(2);
            anguloResult < 0 ? anguloResult = Number(anguloResult) + 360 : Number(anguloResult)
          } else if (xResult < yResult) {
            anguloResult = (Math.acos(xResult / forcaResult) * (180 / Math.PI)).toFixed(2);
            anguloResult < 0 ? anguloResult = Number(anguloResult) + 360 : Number(anguloResult)
          }
        }

        document.querySelector('.js-rx-input').value = xResult.toFixed(2);
        document.querySelector('.js-ry-input').value = yResult.toFixed(2);
        document.querySelector('.js-forca-resultante-input').value = forcaResult.toFixed(2);
        document.querySelector('.js-angulo-resultante-input').value = anguloResult;
      });
  });

  
}