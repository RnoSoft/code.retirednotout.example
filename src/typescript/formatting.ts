

export function formatDate(date: string, format: string='DMY'): string {

	if (typeof date !== "string") {
		throw new Error("Expecting the date type of 'date' to be string: the supplied data type is " + typeof date);
	}

	const dt: Date = new Date(date);
	if (isNaN(dt.getTime())) {
		throw new Error("The input date is invalid: " + date);
	}

	let m: string;
	switch (dt.getMonth()) {
		case 0: 
			m = "Januuary";
			break;
		case 1: 
			m = "February";
			break;
		case 2:
			m = "March";
			break;
		case 3:
			m = "April";
			break;
		case 4:
			m = "May";
			break;
		case 5:
			m = "June";
			break;
		case 6:
			m = "July";
			break;
		case 7:
			m = "August";
			break;
		case 8: 
			m = "September";
			break;
		case 9:
			m = "October";
			break;
		case 10:
			m = "November";
			break;
		default:
			m = "December";
			break;
	}

	switch (format) {
  		case 'MY':
			return `${m} ${dt.getFullYear().toString()}`;
  		case 'DMY':
			const d: number = dt.getDate()
			let t: string;
			switch (d) {
				case 1:
				case 21:
				case 31:
					t = "st";
					break;
				case 2:
				case 22:
					t = "nd";
					break;
				case 3:
				case 23:
					t = "rd";
					break;
				default:
					t = "th";
					break;
			}
			return `${d.toString()}${t} ${m} ${dt.getFullYear().toString()}`;
  		case 'MY':
			return "${} ${m} ${y.toString()}";
  		default: console.log("Invalid day");
			 throw new Error("Date format is invalid: " + format);
	}
}

// ---------------------------------------------------------------------------------------------------------------
