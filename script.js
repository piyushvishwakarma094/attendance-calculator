document.getElementById('attendance-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const totalLectures = parseFloat(document.getElementById('total-lectures').value);
    const totalAbsents = parseFloat(document.getElementById('total-absents').value);
    const totalOAA = parseFloat(document.getElementById('total-oaa').value) || 0;

    // Validation
    if (totalLectures < 0 || totalAbsents < 0 || totalOAA < 0) {
        alert('All values must be non-negative.');
        return;
    }
    if (totalAbsents > totalLectures) {
        alert('Total Absents cannot be greater than Total Lectures.');
        return;
    }

    // Calculation
    const attendancePercentage = 100 - (((totalAbsents - totalOAA) / totalLectures) * 100);
    const roundedPercentage = parseFloat(attendancePercentage.toFixed(2));

    // Fine/Reward calculation
    let fineOrReward = '';
    if (roundedPercentage < 90) {
        const percentBelow90 = Math.floor(90 - roundedPercentage);
        const fine = 400 * Math.pow(2, percentBelow90);
        fineOrReward = `Fine: ₹${fine}`;
    } else if (roundedPercentage >= 97 && roundedPercentage < 99) {
        fineOrReward = 'Reward: ₹2000';
    } else if (roundedPercentage >= 99 && roundedPercentage <= 100) {
        fineOrReward = 'Reward: ₹3000';
    }

    // Display result
    let resultText = `Attendance Percentage: ${roundedPercentage}%`;
    if (fineOrReward) {
        resultText += ` | ${fineOrReward}`;
    }
    document.getElementById('result').textContent = resultText;
});


