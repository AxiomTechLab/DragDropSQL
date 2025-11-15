import { useState } from 'react'
import './QueryBuilder.css'

interface QueryField {
  id: string
  name: string
  type: 'select' | 'from' | 'where' | 'join' | 'orderBy'
}

interface QueryConfig {
  selectFields: string[]
  fromTable: string
  whereConditions: Array<{ field: string; operator: string; value: string }>
  joins: Array<{ table: string; on: string }>
  orderByFields: string[]
}

export default function QueryBuilder() {
  const [query, setQuery] = useState<QueryConfig>({
    selectFields: [],
    fromTable: '',
    whereConditions: [],
    joins: [],
    orderByFields: [],
  })

  const [generatedSQL, setGeneratedSQL] = useState('')
  const [availableFields, setAvailableFields] = useState([
    'id',
    'name',
    'email',
    'created_at',
    'status',
  ])

  // Generate SQL from query config
  const generateSQL = () => {
    let sql = ''

    // SELECT clause
    if (query.selectFields.length > 0) {
      sql = `SELECT ${query.selectFields.join(', ')}`
    } else {
      sql = 'SELECT *'
    }

    // FROM clause
    if (query.fromTable) {
      sql += ` FROM ${query.fromTable}`
    }

    // JOIN clause
    query.joins.forEach((join) => {
      sql += ` JOIN ${join.table} ON ${join.on}`
    })

    // WHERE clause
    if (query.whereConditions.length > 0) {
      const conditions = query.whereConditions
        .map((cond) => `${cond.field} ${cond.operator} '${cond.value}'`)
        .join(' AND ')
      sql += ` WHERE ${conditions}`
    }

    // ORDER BY clause
    if (query.orderByFields.length > 0) {
      sql += ` ORDER BY ${query.orderByFields.join(', ')}`
    }

    setGeneratedSQL(sql)
  }

  const addSelectField = (field: string) => {
    if (!query.selectFields.includes(field)) {
      setQuery({
        ...query,
        selectFields: [...query.selectFields, field],
      })
    }
  }

  const removeSelectField = (field: string) => {
    setQuery({
      ...query,
      selectFields: query.selectFields.filter((f) => f !== field),
    })
  }

  const addWhereCondition = () => {
    setQuery({
      ...query,
      whereConditions: [
        ...query.whereConditions,
        { field: '', operator: '=', value: '' },
      ],
    })
  }

  const updateWhereCondition = (
    index: number,
    key: string,
    value: string
  ) => {
    const updated = [...query.whereConditions]
    updated[index] = { ...updated[index], [key]: value }
    setQuery({ ...query, whereConditions: updated })
  }

  const removeWhereCondition = (index: number) => {
    setQuery({
      ...query,
      whereConditions: query.whereConditions.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="query-builder">
      <div className="builder-container">
        <div className="builder-panel">
          <h3>SELECT Fields</h3>
          <div className="available-fields">
            <p className="label">Available Fields:</p>
            {availableFields.map((field) => (
              <button
                key={field}
                className="field-button"
                onClick={() => addSelectField(field)}
              >
                + {field}
              </button>
            ))}
          </div>

          <div className="selected-fields">
            <p className="label">Selected:</p>
            {query.selectFields.length > 0 ? (
              query.selectFields.map((field) => (
                <div key={field} className="selected-item">
                  <span>{field}</span>
                  <button onClick={() => removeSelectField(field)}>×</button>
                </div>
              ))
            ) : (
              <p className="empty">None selected (will use *)</p>
            )}
          </div>
        </div>

        <div className="builder-panel">
          <h3>FROM Table</h3>
          <input
            type="text"
            placeholder="Table name"
            value={query.fromTable}
            onChange={(e) =>
              setQuery({ ...query, fromTable: e.target.value })
            }
            className="input-field"
          />
        </div>

        <div className="builder-panel">
          <h3>WHERE Conditions</h3>
          {query.whereConditions.map((cond, idx) => (
            <div key={idx} className="condition-row">
              <select
                value={cond.field}
                onChange={(e) =>
                  updateWhereCondition(idx, 'field', e.target.value)
                }
                className="condition-select"
              >
                <option value="">Field</option>
                {availableFields.map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))}
              </select>

              <select
                value={cond.operator}
                onChange={(e) =>
                  updateWhereCondition(idx, 'operator', e.target.value)
                }
                className="condition-select"
              >
                <option value="=">=</option>
                <option value="!=">!=</option>
                <option value=">">&gt;</option>
                <option value="<">&lt;</option>
                <option value=">=">&gt;=</option>
                <option value="<=">&lt;=</option>
                <option value="LIKE">LIKE</option>
              </select>

              <input
                type="text"
                placeholder="Value"
                value={cond.value}
                onChange={(e) =>
                  updateWhereCondition(idx, 'value', e.target.value)
                }
                className="condition-input"
              />

              <button
                onClick={() => removeWhereCondition(idx)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          ))}
          <button onClick={addWhereCondition} className="add-btn">
            + Add Condition
          </button>
        </div>
      </div>

      <div className="sql-output">
        <div className="button-group">
          <button onClick={generateSQL} className="generate-btn">
            Generate SQL
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(generatedSQL)
              alert('SQL copied to clipboard!')
            }}
            className="copy-btn"
            disabled={!generatedSQL}
          >
            Copy SQL
          </button>
        </div>

        {generatedSQL && (
          <div className="sql-box">
            <h4>Generated SQL:</h4>
            <pre>{generatedSQL}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
