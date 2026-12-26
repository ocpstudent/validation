import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
    name: yup.string().required("Name is a required field"),
    address: yup.string().required("Address is a required field"),
    city: yup.string().required("City is a required field"),
    state: yup.string().required("State is a required field"),
    phone: yup
        .string()
        .required("Phone is a required field")
        .matches(
            /^(\+\d{1,2}\s?)?1?\-?\.?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/,
            "Invalid phone number format"
        ),
    zipcode: yup
        .string()
        .required("Zipcode is a required field")
        .matches(/^\d{5}(?:[-\s]\d{4})?$/, "Invalid zipcode format"),
});


export default function ReactHookFormExampple() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schema) });

    const onSubmit = (data) => {
        console.log(data);
    };
    // const { register, handleSubmit, formState: { errors } } = useForm();
    // const onSubmit = (data) => console.log(data)
    // console.log(errors)
    return (

        <form onSubmit={handleSubmit(onSubmit)}>
            <label>Name</label>
            <input {...register("name")} />
            {errors.name && <p>{errors.name.message}</p>}

            <label>Address</label>
            <input {...register("address")} />
            {errors.address && <p>{errors.address.message}</p>}

            <div className="input-group">
                <div className="input-field">
                    <label>City</label>
                    <input {...register("city")} />
                    {errors.city && <p>{errors.city.message}</p>}
                </div>
                <div className="input-field">
                    <label>State</label>
                    <input {...register("state")} />
                    {errors.state && <p>{errors.state.message}</p>}
                </div>
                <div className="input-field">
                    <label>ZIP Code</label>
                    <input {...register("zipcode")} />
                    {errors.zipcode && <p>{errors.zipcode.message}</p>}
                </div>
            </div>
            <label>Phone</label>
            <input {...register("phone")} />
            {errors.phone && <p>{errors.phone.message}</p>}

            <input type="submit" />
        </form>

        // <form onSubmit={handleSubmit((data) => onSubmit(data))}>
        //     <input {...register('firstName', { required: true })} />
        //     {errors.firstName && <p>first Name is required.</p>}<br />
        //     <input {...register('lastName', { required: true })} />
        //     {errors.lastName && <p>Last name is required.</p>}<br />
        //     <input {...register('age', { required: true, pattern: /\d+/ })} />
        //     {errors.age?.type == "required" && <p>Age is Required.</p>}
        //     {errors.age?.type == "pattern" && <p>Please enter a number for age.</p>}
        //     <br />
        //     <input type="submit" />
        // </form>
    )
}
