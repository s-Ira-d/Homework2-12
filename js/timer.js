// new CountdownTimer({
//   selector: "#timer-1",
//   targetDate: new Date("Jul 17, 2019"),
// });
// /*
//  * Дні, що залишилися: ділимо значення UTC на 1000 * 60 * 60 * 24, кількість
//  * мілісекунд в один день (мілісекунди * секунди * хвилини * години)
//  */
// const days = Math.floor(time / (1000 * 60 * 60 * 24));
// ​
// /*
//  * Решта годин: отримуємо залишок від попереднього розрахунку за допомогою оператора
//  * залишку% і ділимо його на кількість мілісекунд в одній годині
//  * (1000 * 60 * 60 = мілісекунди * хвилини * секунди)
//  */
// const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
// ​
// /*
//  * Решта хвилин: отримуємо хвилини, що залишилися і ділимо їх на кількість
//  * мілісекунд в одній хвилині (1000 * 60 = мілісекунди * секунди)
//  */
// const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
// ​
// /*
//  * Решта секунд: отримуємо секунди, які залишилися і ділимо їх на кількість
//  * миллисекунд в одной секунде (1000)
//  */
// const secs = Math.floor((time % (1000 * 60)) / 1000);
class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.selector = selector;
    this.targetDate = targetDate;

    // Знаходимо DOM-елементи для оновлення часу
    this.refs = {
      days: document.querySelector(`${selector} [data-value="days"]`),
      hours: document.querySelector(`${selector} [data-value="hours"]`),
      mins: document.querySelector(`${selector} [data-value="mins"]`),
      secs: document.querySelector(`${selector} [data-value="secs"]`),
    };

    console.log(this.refs);

    // Запускаємо таймер
    this.start();
  }

  start() {
    this.intervalId = setInterval(() => {
      const time = this.targetDate - Date.now();

      // Якщо час вийшов — стоп
      if (time <= 0) {
        clearInterval(this.intervalId);
        this.updateClock({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }

      // Обчислення значень
      const days = Math.floor(time / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((time % (1000 * 60)) / 1000);

      // Оновлюємо інтерфейс
      this.updateClock({ days, hours, mins, secs });
    }, 1000);
  }

  updateClock({ days, hours, mins, secs }) {
    // Якщо дні можуть бути 3-4-5-значні — не робимо padStart
    this.refs.days.textContent = days;

    // Гг:Хх:Сс — робимо двозначними
    this.refs.hours.textContent = String(hours).padStart(2, "0");
    this.refs.mins.textContent = String(mins).padStart(2, "0");
    this.refs.secs.textContent = String(secs).padStart(2, "0");
  }
}
new CountdownTimer({
  selector: "#timer-1",
  targetDate: new Date("Dec 31, 2025 23:59:59"),
});
