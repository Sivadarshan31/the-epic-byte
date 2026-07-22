const db = require('../config/db');

class OpportunityModel {
    /**
     * Fetch paginated list of opportunities with dynamic filtering and sorting
     * @param {Object} filters 
     * @returns {Promise<{ opportunities: Array, totalCount: number }>}
     */
    static async findAll({ keyword, category, location, organization, skills, deadline_before, sortBy = 'latest', page = 1, limit = 10 }) {
        let whereClauses = [];
        let params = [];

        if (keyword) {
            whereClauses.push(`(title LIKE ? OR description LIKE ? OR organization LIKE ? OR skills_required LIKE ?)`);
            const searchTerm = `%${keyword}%`;
            params.push(searchTerm, searchTerm, searchTerm, searchTerm);
        }

        if (category) {
            whereClauses.push(`category = ?`);
            params.push(category);
        }

        if (location) {
            whereClauses.push(`location LIKE ?`);
            params.push(`%${location}%`);
        }

        if (organization) {
            whereClauses.push(`organization LIKE ?`);
            params.push(`%${organization}%`);
        }

        if (skills) {
            whereClauses.push(`skills_required LIKE ?`);
            params.push(`%${skills}%`);
        }

        if (deadline_before) {
            whereClauses.push(`deadline <= ?`);
            params.push(deadline_before);
        }

        const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

        // Determine Sorting
        let sortSql = 'ORDER BY created_at DESC';
        if (sortBy === 'deadline') {
            sortSql = 'ORDER BY deadline ASC';
        } else if (sortBy === 'organization') {
            sortSql = 'ORDER BY organization ASC';
        }

        // Count Total Matching Records
        const countSql = `SELECT COUNT(*) as count FROM opportunities ${whereSql}`;
        const countResult = await db.get(countSql, params);
        const totalCount = countResult ? countResult.count : 0;

        // Apply Pagination
        const offset = (page - 1) * limit;
        const querySql = `SELECT * FROM opportunities ${whereSql} ${sortSql} LIMIT ? OFFSET ?`;
        const queryParams = [...params, limit, offset];

        const opportunities = await db.query(querySql, queryParams);

        return { opportunities, totalCount };
    }

    /**
     * Find single opportunity by ID
     * @param {number} id 
     */
    static async findById(id) {
        const sql = `SELECT * FROM opportunities WHERE id = ? LIMIT 1`;
        return await db.get(sql, [id]);
    }

    /**
     * Insert new opportunity
     * @param {Object} data 
     */
    static async create(data) {
        const {
            title,
            description,
            category,
            organization,
            location = 'Remote',
            eligibility = null,
            salary_or_prize = null,
            application_url,
            deadline = null,
            skills_required = null,
            logo = null
        } = data;

        const sql = `
            INSERT INTO opportunities (
                title, description, category, organization, location, eligibility, 
                salary_or_prize, application_url, deadline, skills_required, logo
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const params = [
            title, description, category, organization, location, eligibility,
            salary_or_prize, application_url, deadline, skills_required, logo
        ];

        const result = await db.run(sql, params);
        return result.lastID;
    }

    /**
     * Update existing opportunity by ID
     * @param {number} id 
     * @param {Object} data 
     */
    static async update(id, data) {
        const {
            title,
            description,
            category,
            organization,
            location,
            eligibility,
            salary_or_prize,
            application_url,
            deadline,
            skills_required,
            logo
        } = data;

        const sql = `
            UPDATE opportunities
            SET title = ?, description = ?, category = ?, organization = ?, location = ?,
                eligibility = ?, salary_or_prize = ?, application_url = ?, deadline = ?,
                skills_required = ?, logo = ?
            WHERE id = ?
        `;
        const params = [
            title, description, category, organization, location,
            eligibility, salary_or_prize, application_url, deadline,
            skills_required, logo, id
        ];

        const result = await db.run(sql, params);
        return result.changes > 0;
    }

    /**
     * Delete opportunity by ID
     * @param {number} id 
     */
    static async delete(id) {
        const sql = `DELETE FROM opportunities WHERE id = ?`;
        const result = await db.run(sql, [id]);
        return result.changes > 0;
    }
}

module.exports = OpportunityModel;
