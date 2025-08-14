const pool = require('../db');
const { employeeSchema } = require('../validations/employeeValidation');
const messages = require('../constants/messages');

// POST - Bulk Insert via Stored Procedure
exports.createEmployees = async (req, res) => {
    try {
        const employees = req.body;

        if (!Array.isArray(employees) || employees.length === 0) {
            return res.status(400).json({ statusCode: 400,
                success: false,
                data: {
                    message: messages.ERROR.VALIDATION_FAILED,
                    count: "0",
                    employess: []
                }});
        }

        // Validate each employee before sending to DB
        for (const emp of employees) {
            const { error } = employeeSchema.validate(emp);
            if (error) {
                return res.status(400).json({statusCode: 400,
                    success: false,
                    data: {
                        message: error.details[0].message,
                        count: "0",
                        employess: []
                    } });
            }
        }

        const connection = await pool.getConnection();
        try {
            await connection.query("CALL BulkInsertEmployees(?)", [JSON.stringify(employees)]);
            res.json({ statusCode: 200,
                success: true,
                data: {
                    message: messages.SUCCESS.EMPLOYEE_CREATED,
                    count: employees.length.toString(),
                    employess: employees
                }});
        } finally {
            connection.release();
        }
    } catch (err) {
        res.status(500).json({statusCode: 500,
            success: false,
            data: {
                message: messages.ERROR.DB_ERROR,
                error: err.message,
                count: "0",
                employess: []
            }});
    }
};

// GET - List with Filters (Dynamic Query Stored Procedure)
exports.getEmployees = async (req, res) => {
    try {
        const { limit, offset, department } = req.query;
        const connection = await pool.getConnection();
        try {
            const [rows] = await connection.query("CALL GetEmployeesDynamic(?, ?, ?)", [
                limit || null,
                offset || null,
                department || null
            ]);

            // Call again without limit/offset to get total count
            const [countRows] = await connection.query("CALL GetEmployeesDynamic(?, ?, ?)", [
                null,
                null,
                department || null
            ]);

            res.json({ statusCode: 200,
                success: true,
                data: {
                    message: "Employees retrieved successfully",
                    count: countRows[0].length,
                    employees: rows[0]} });
        } finally {
            connection.release();
        }
    } catch (err) {
        res.status(500).json({ statusCode: 500,
            success: false,
            data: {
                message: messages.ERROR.DB_ERROR,
                error: err.message }});
    }
};
