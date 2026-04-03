const Reducer = (state, action) => {
  //Reducer → ayrı faylda yazılmış reducer funksiyasıdır.
  // //Yəni state-in necə dəyişəcəyini orada müəyyən etmisən
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export default Reducer;
