enum WeekDays {
    Monday = "Thứ Hai",
    Tuesday = "Thứ Ba",
    Wednesday = "Thứ Tư",
    Thursday = "Thứ Năm",
    Friday = "Thứ Sáu",
    Saturday = "Thứ Bảy",
    Sunday = "Chủ Nhật"
}

function printEnumValues<T extends object>(enumObj: T): void {
    const enumList = Object.keys(enumObj).map(key => (enumObj as any)[key]) as string[];
    enumList.forEach(dayName => {
        console.log(dayName);
    });
}

printEnumValues(WeekDays);
