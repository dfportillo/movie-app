export class MovieFormatter {
    public static currency = (value:number):string => {
        return new Intl.NumberFormat('en-US',{
            style:'currency',
            currency:'USD',
        }).format(value)
    }
}