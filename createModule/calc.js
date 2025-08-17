function sumData(a, b) {
  return a + b;
}
export default sumData; // default export

export function multiply(a, b) {
  // by writing export before a function/variable/obj etc i can pass it as named export
  return a * b;
}

// export { multiply }; //named export
