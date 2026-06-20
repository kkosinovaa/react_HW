import * as Joi from "joi";

export const carValidator = Joi.object({
    brand: Joi.string().pattern(new RegExp('^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$'))
        .messages({'string.pattern.base': 'You must enter a valid brand name'}),
    price: Joi.number().min(0).max(1000000)
        .messages({'number.min': 'Price must be greater than 0', 'number.max': 'Price must be less than 1000000'}),
    year: Joi.number().min(1990).max(2024)
        .messages({'number.min': 'Year must be greater than 1990', 'number.max': 'Year must be less than 2024'})
})