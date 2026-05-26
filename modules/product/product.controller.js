import { productmodel } from "./product.model.js";

export const createProduct = async (req, res) => {
    try {
        const productdata = new productmodel({ ...req.body });
        const validateError = productdata.validateSync();
        if (validateError) {
            res.status(400).json({ message: "Validation error occured!", error: validateError });
        }
        await productdata.save();
        res.status(201).json({ message: "Product created success!", data: productdata });

    } catch (error) {
        res.status(500).json({ message: "Something went wrong!", error: error?.message });
    }
}

export const getProducts = async (req, res) => {
    try {
        let { pageNo, limit } = req.query;

        pageNo = toNumber(pageNo);
        limit = toNumber(limit);
        const toSkip = (pageNo - 1) * limit;

        const products = await productmodel.find({}).skip(toSkip).limit();
        const totalProducts = await productmodel.countDocuments();

        res.status(200).json({
            message: "Product found success!", data: {
                products,
                totalProductsCount: totalProducts // used to show totalPage number to getting totaldocumenst count.
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Something went wrong!", error: error?.message });
    }
}
