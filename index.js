//TASK1

const car = {
    manufacturer: "BMW",
    model: "M4",
    year: 2022,
    averageSpeed: 80
};

function showCarInfo(car) {
    alert(
        `Manufacturer: ${car.manufacturer}\n` +
        `Model: ${car.model}\n` +
        `Year: ${car.year}\n` +
        `Average speed: ${car.averageSpeed} km/h`
    );
}

function calculateTravelTime(car, distance) {
    const drivingHours = distance / car.averageSpeed;
    const breaks = Math.max(0, Math.ceil(drivingHours / 4) - 1);

    return drivingHours + breaks;
}

showCarInfo(car);

const distance = Number(prompt("Enter the distance in kilometers:"));

if (Number.isFinite(distance) && distance >= 0) {
    const travelTime = calculateTravelTime(car, distance);
    alert(`Travel time including breaks: ${travelTime.toFixed(2)} hours`);
} else {
    alert("Please enter a valid distance.");
}





//TASK2


function createFraction(numerator, denominator) {
    if (!Number.isInteger(numerator) || !Number.isInteger(denominator)) {
        throw new Error("The numerator and denominator must be integers.");
    }

    if (denominator === 0) {
        throw new Error("The denominator cannot be zero.");
    }

    return { numerator, denominator };
}

function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);

    while (b !== 0) {
        const remainder = a % b;
        a = b;
        b = remainder;
    }

    return a;
}

function simplifyFraction(fraction) {
    const { numerator, denominator } = fraction;
    const divisor = gcd(numerator, denominator);
    const sign = denominator < 0 ? -1 : 1;

    return createFraction(
        sign * numerator / divisor,
        Math.abs(denominator) / divisor
    );
}

function addFractions(a, b) {
    return simplifyFraction(createFraction(
        a.numerator * b.denominator + b.numerator * a.denominator,
        a.denominator * b.denominator
    ));
}

function subtractFractions(a, b) {
    return simplifyFraction(createFraction(
        a.numerator * b.denominator - b.numerator * a.denominator,
        a.denominator * b.denominator
    ));
}

function multiplyFractions(a, b) {
    return simplifyFraction(createFraction(
        a.numerator * b.numerator,
        a.denominator * b.denominator
    ));
}

function divideFractions(a, b) {
    if (b.numerator === 0) {
        throw new Error("Cannot divide by zero.");
    }

    return simplifyFraction(createFraction(
        a.numerator * b.denominator,
        a.denominator * b.numerator
    ));
}

function formatFraction(fraction) {
    return `${fraction.numerator}/${fraction.denominator}`;
}

function readFraction(label) {
    const numerator = Number(prompt(`Enter the ${label} numerator:`));
    const denominator = Number(prompt(`Enter the ${label} denominator:`));

    return createFraction(numerator, denominator);
}

try {
    const first = readFraction("first fraction's");
    const second = readFraction("second fraction's");

    const a = formatFraction(first);
    const b = formatFraction(second);

    const quotient = second.numerator === 0
        ? "Cannot divide by zero."
        : formatFraction(divideFractions(first, second));

    alert(
        `${a} + ${b} = ${formatFraction(addFractions(first, second))}\n` +
        `${a} - ${b} = ${formatFraction(subtractFractions(first, second))}\n` +
        `${a} × ${b} = ${formatFraction(multiplyFractions(first, second))}\n` +
        `${a} ÷ ${b} = ${quotient}\n\n` +
        `Simplified first fraction: ${formatFraction(simplifyFraction(first))}\n` +
        `Simplified second fraction: ${formatFraction(simplifyFraction(second))}`
    );
} catch (error) {
    alert(error.message);
}