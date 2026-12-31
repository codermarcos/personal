
const ONE_DAY_IN_MILIS = 1_000 * 60 * 60 * 24;

function calculateDays(startDate, endDate) {
	const end = new Date(...endDate);
	const start = new Date(...startDate);
	const diff = Math.abs(end.getTime() - start.getTime());

	// Daylight saving time adds or removes an hour, so it can't be rounded up
	const days = Math.round(diff / ONE_DAY_IN_MILIS);

	return days;
}

const pieChart = {
	getCoordinatesForPercent,
	center: 1.5,
};

function getCoordinatesForPercent(percent) {
	const x = Math.cos(2 * Math.PI * percent) + pieChart.center;
	const y = Math.sin(2 * Math.PI * percent) + pieChart.center;
	return [x.toFixed(3), y.toFixed(3)];
}

export default { calculateDays, pieChart };
