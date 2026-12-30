let x = new XMLHttpRequest();
x.open("GET", "admin/qr");
x.onload = () => {
  const qrCode = new QRCodeStyling(
    {
      "type": "canvas",
      "shape": "square",
      "width": 512,
      "height": 512,
      "data": `http://${x.responseText}:3200`,
      "margin": 0,
      "qrOptions": {
        "typeNumber": "0",
        "mode": "Byte",
        "errorCorrectionLevel": "Q"
      },
      "dotsOptions": {
        "type": "rounded",
        "color": "#8b0000aa",
        "roundSize": true
      },
      "backgroundOptions": {
        "round": 0,
        "color": "transparent"
      },
      "dotsOptionsHelper": {
        "colorType": {
          "single": true,
          "gradient": false
        }
      },
      "cornersSquareOptions": {
        "type": "extra-rounded",
        "color": "#000000",
        "gradient": null
      },
      "cornersSquareOptionsHelper": {
        "colorType": {
          "single": true,
          "gradient": false
        },
        "gradient": {
          "linear": true,
          "radial": false,
          "color1": "#000000",
          "color2": "#000000",
          "rotation": "0"
        }
      },
      "cornersDotOptions": {
        "type": "dot",
        "color": "#000000"
      },
      "cornersDotOptionsHelper": {
        "colorType": {
          "single": true,
          "gradient": false
        }
      }
    }
  );

  qrCode.append(document.getElementById("qrcode"));
}
x.send();