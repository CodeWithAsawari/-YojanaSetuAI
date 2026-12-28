from decimal import Decimal


def check_condition(actual_value, operator, expected_value):

    if actual_value is None:
        return None

    try:
        # Numeric comparisons
        if operator == ">":
            return Decimal(str(actual_value)) > Decimal(str(expected_value))

        elif operator == ">=":
            return Decimal(str(actual_value)) >= Decimal(str(expected_value))

        elif operator == "<":
            return Decimal(str(actual_value)) < Decimal(str(expected_value))

        elif operator == "<=":
            return Decimal(str(actual_value)) <= Decimal(str(expected_value))

        # Text comparisons
        elif operator == "==":
            return str(actual_value).strip().lower() == str(expected_value).strip().lower()

        elif operator == "!=":
            return str(actual_value).strip().lower() != str(expected_value).strip().lower()

        else:
            return None

    except (ValueError, TypeError, ArithmeticError):
        return None


def evaluate_eligibility(citizen, rules):

    results = []
    missing_information = []

    for rule in rules:

        field_name = rule.field_name
        operator = rule.operator
        expected_value = rule.expected_value

        actual_value = getattr(citizen, field_name, None)

        if actual_value is None:

            missing_information.append(field_name)

            results.append({
                "field": field_name,
                "status": "MORE_INFORMATION_REQUIRED",
                "explanation": f"Please provide {field_name}."
            })

            continue

        condition = check_condition(
            actual_value,
            operator,
            expected_value
        )

        if condition is True:
            status = "PASS"

        elif condition is False:
            status = "FAIL"

        else:
            status = "NEEDS_REVIEW"

        results.append({
            "field": field_name,
            "actual_value": str(actual_value),
            "expected_value": expected_value,
            "operator": operator,
            "status": status,
            "explanation": rule.explanation
        })

    # Overall result

    if missing_information:
        overall_status = "MORE_INFORMATION_REQUIRED"

    elif any(r["status"] == "FAIL" for r in results):
        overall_status = "NOT_ELIGIBLE"

    elif any(r["status"] == "NEEDS_REVIEW" for r in results):
        overall_status = "NEEDS_REVIEW"

    else:
        overall_status = "ELIGIBLE"

    return {
        "overall_status": overall_status,
        "rule_results": results,
        "missing_information": missing_information
    }