console.log("Before definitions");

try {
  console.log(getCalculation("area")("circle", 10));
} catch (error) {
  console.log("Error (call before):", error.message);
}

console.log("typeof calculateArea:", typeof calculateArea);

try {
  console.log("typeof calculatePerimeter:", typeof calculatePerimeter);
} catch (error) {
  console.log("Error (calculatePerimeter):", error.message);
}

console.log("typeof getCalculation:", typeof getCalculation);

function calculateArea(shape, value) {
  if (shape === "circle") {
    return Math.PI * value * value;
  }
  if (shape === "square") {
    return value * value;
  }
}

const calculatePerimeter = function(shape, value) {
  if (shape === "circle") {
    return 2 * Math.PI * value;
  }
  if (shape === "square") {
    return 4 * value;
  }
};

function getCalculation(type) {
  if (type === "area") {
    return calculateArea;
  }
  if (type === "perimeter") {
    return calculatePerimeter;
  }
}

console.log("After definitions");

console.log("Area circle:", getCalculation("area")("circle", 10));
console.log("Perimeter square:", getCalculation("perimeter")("square", 5));
