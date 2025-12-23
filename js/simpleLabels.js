// ========== SIMPLE TEXT LABELS FOR ACUPOINTS ==========
// Updated version - plain text only, no background boxes

function createSimpleTextLabel(text, fontSize) {
    /* Creates a simple text sprite without background boxes
       text: the point name to display (e.g., "VC2", "P1")
       fontSize: size of the font (default: 32)
    */
    fontSize = fontSize || 32;

    // Create canvas
    var canvas = document.createElement('canvas');
    var context = canvas.getContext('2d');

    // Set font
    var fontFace = 'Arial';
    context.font = 'Bold ' + fontSize + 'px ' + fontFace;

    // Measure text
    var metrics = context.measureText(text);
    var textWidth = metrics.width;

    // Set canvas size (small padding only)
    canvas.width = textWidth + 10;
    canvas.height = fontSize + 10;

    // Redraw with correct size
    context.font = 'Bold ' + fontSize + 'px ' + fontFace;
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    // Draw text with shadow for visibility
    context.shadowColor = 'rgba(0, 0, 0, 0.8)';
    context.shadowBlur = 4;
    context.shadowOffsetX = 2;
    context.shadowOffsetY = 2;

    // White text
    context.fillStyle = '#FFFFFF';
    context.fillText(text, canvas.width / 2, canvas.height / 2);

    // Create texture
    var texture = new THREE.Texture(canvas);
    texture.needsUpdate = true;

    // Create sprite
    var spriteMaterial = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthTest: false,
        depthWrite: false
    });

    var sprite = new THREE.Sprite(spriteMaterial);

    // Scale - adjust based on font size
    var scale = fontSize / 8;
    sprite.scale.set(scale, scale / 2, 1.0);

    return sprite;
}

// Function to add simple labels to all acupoints
function addSimpleLabelsToAllPoints() {
    var labeledCount = 0;
    var labels = [];

    scene.children.forEach(function (child) {
        if (child instanceof THREE.Mesh && child.name) {
            // Check if it's an acupoint sphere (has SphereGeometry)
            if (child.geometry && child.geometry.type === "SphereGeometry") {
                // Create simple label
                var label = createSimpleTextLabel(child.name.toUpperCase(), 24);

                // Position label slightly above and to the right of the point
                label.position.set(
                    child.position.x + 1.5,
                    child.position.y + 1.5,
                    child.position.z
                );

                // Add to scene
                scene.add(label);
                labels.push(label);
                labeledCount++;
            }
        }
    });

    console.log('Added labels to ' + labeledCount + ' acupoints');
    return labels;
}

// Global labels array for toggling visibility
var allLabels = [];

// Function to toggle label visibility
function toggleLabels(visible) {
    allLabels.forEach(function (label) {
        label.visible = visible;
    });
}

// Auto-add labels after scene is loaded
// Call this after all points are created
function initializeLabels() {
    // Wait a bit for model to load
    setTimeout(function () {
        allLabels = addSimpleLabelsToAllPoints();
        console.log('Total acupoints in system: ' + allLabels.length);
    }, 1000);
}
