
let number = Number(prompt("Введите число от 1 до 10:"));

if (number < 1 || number > 10 || !Number.isInteger(number)) {
    console.log("Ошибка! Число должно быть от 1 до 10.");
} else {
    let mode = Number(prompt(
        "Выберите режим:\n" +
        "1 — Обычная таблица умножения\n" +
        "2 — Таблица в обратном порядке\n" +
        "3 — Только с чётными множителями\n" +
        "4 — Полная таблица от 1 до введённого числа"
    ));

    switch (mode) {
        case 1:
            console.log("Обычная таблица умножения:");
            for (let i = 1; i <= 10; i++) {
                console.log(`${number} × ${i} = ${number * i}`);
            }
            break;

        case 2:
            console.log("Таблица в обратном порядке:");
            let i = 10;
            while (i >= 1) {
                console.log(`${number} × ${i} = ${number * i}`);
                i--;
            }
            break;

        case 3:
            console.log("Таблица с чётными множителями:");
            for (let i = 1; i <= 10; i++) {
                if (i % 2 !== 0) {
                    continue;
                }
                console.log(`${number} × ${i} = ${number * i}`);
            }
            break;

        case 4:
            console.log("Полная таблица умножения:");
            for (let i = 1; i <= number; i++) {
                let row = "";
                for (let j = 1; j <= number; j++) {
                    row += `${i * j}\t`;
                }
                console.log(row);
            }
            break;

        default:
            console.log("Ошибка! Такого режима не существует.");
    }
}
