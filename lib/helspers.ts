

export function isEmpty(value : any){
    return (
        value == null ||
        (Array.isArray(value) &&  value.length === 0) ||
        (typeof value === "object" && !Array.isArray(value) && Object.keys.length === 0)
    )
}