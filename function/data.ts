// const today = new Date();
// console.log(today);
// console.log(today.getDay());
// console.log(new Date("2002-07-01").getMonth());
// console.log(new Date("2002-07-01").getDay());
// const monday = new Date(today);
// console.log("monday", monday);
// const tomorrow = today.setDate(today.getDate() + 1);
// console.log(tomorrow);

const getCurrentWeek = () => {
  const today = new Date();
  const day = today.getDay();

  const monday = new Date(today);
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  return getWeekDates(monday);
};
const getWeekDates = (startDate: Date) => {
  const days = ["mon", "tue", "wed", "thu", "fri"] as const;

  return days.map((day, index) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);

    return {
      key: day,
      day: date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
      date: date.getDate(),
      fullDate: date,
    };
  });
};
console.log(getCurrentWeek());
