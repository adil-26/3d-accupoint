// ========== TEXT LABEL FUNCTION FOR ACUPOINTS ==========
function makeTextSprite(message, parameters) {
    /* Função para criar sprites de texto (labels) para os acupontos
       message: texto a ser exibido (ex: "VC2", "P1", etc.)
       parameters: objeto com opções de customização
    */
    if (parameters === undefined) parameters = {};

    var fontface = parameters.hasOwnProperty("fontface") ? parameters["fontface"] : "Arial";
    var fontsize = parameters.hasOwnProperty("fontsize") ? parameters["fontsize"] : 16;
    var borderThickness = parameters.hasOwnProperty("borderThickness") ? parameters["borderThickness"] : 3;
    var borderColor = parameters.hasOwnProperty("borderColor") ? parameters["borderColor"] : { r: 0, g: 0, b: 0, a: 1.0 };
    var backgroundColor = parameters.hasOwnProperty("backgroundColor") ? parameters["backgroundColor"] : { r: 255, g: 255, b: 255, a: 0.9 };
    var textColor = parameters.hasOwnProperty("textColor") ? parameters["textColor"] : { r: 0, g: 0, b: 0, a: 1.0 };

    // Cria um canvas para desenhar o texto
    var canvas = document.createElement('canvas');
    var context = canvas.getContext('2d');
    context.font = "Bold " + fontsize + "px " + fontface;

    // Calcula o tamanho do texto
    var metrics = context.measureText(message);
    var textWidth = metrics.width;

    // Define o tamanho do canvas com padding
    canvas.width = textWidth + borderThickness * 4;
    canvas.height = fontsize * 1.4 + borderThickness * 2;

    // Reconfigura o contexto após redimensionar o canvas
    context.font = "Bold " + fontsize + "px " + fontface;

    // Desenha o fundo com borda arredondada
    context.fillStyle = "rgba(" + backgroundColor.r + "," + backgroundColor.g + "," + backgroundColor.b + "," + backgroundColor.a + ")";
    context.strokeStyle = "rgba(" + borderColor.r + "," + borderColor.g + "," + borderColor.b + "," + borderColor.a + ")";
    context.lineWidth = borderThickness;

    // Cria um retângulo arredondado
    roundRect(context, borderThickness / 2, borderThickness / 2, textWidth + borderThickness * 3, fontsize * 1.4 + borderThickness, 6);

    // Desenha o texto
    context.fillStyle = "rgba(" + textColor.r + ", " + textColor.g + ", " + textColor.b + ", 1.0)";
    context.fillText(message, borderThickness * 2, fontsize + borderThickness);

    // Cria a textura a partir do canvas
    var texture = new THREE.Texture(canvas);
    texture.needsUpdate = true;

    // Cria o material do sprite
    var spriteMaterial = new THREE.SpriteMaterial({ map: texture, depthTest: false, depthWrite: false });
    var sprite = new THREE.Sprite(spriteMaterial);

    // Escala o sprite (ajuste conforme necessário para o seu modelo)
    sprite.scale.set(8, 4, 1.0);

    return sprite;
}

// Função auxiliar para desenhar retângulo arredondado
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

// Função para adicionar label a um acuponto
function addTextLabel(pointName, position, color) {
    /* Adiciona um label de texto 3D próximo a um acuponto
       pointName: nome do ponto (ex: "VC2")
       position: coordenadas {x, y, z} do acuponto
       color: cor do texto (opcional)
    */
    var parameters = {
        fontsize: 14,
        fontface: "Arial",
        borderColor: { r: 0, g: 0, b: 0, a: 1.0 },
        backgroundColor: { r: 255, g: 255, b: 255, a: 0.8 }
    };

    if (color) {
        parameters.textColor = color;
    }

    var sprite = makeTextSprite(pointName.toUpperCase(), parameters);

    // Posiciona o label acima e um pouco afastado do ponto
    sprite.position.set(position.x + 2, position.y + 2, position.z);

    // Adiciona na cena
    scene.add(sprite);

    return sprite;
}
