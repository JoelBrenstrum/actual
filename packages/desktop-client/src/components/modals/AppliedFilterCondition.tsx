import React from 'react';

import { Text } from '@actual-app/components/text';
import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';
import type { RuleConditionEntity } from '@actual-app/core/types/models';

import { subfieldFromFilter } from '#components/filters/subfieldFromFilter';
import { Value } from '#components/rules/Value';
import { friendlyOp, mapField } from '#util/rule';

type AppliedFilterConditionProps = {
  condition: RuleConditionEntity;
};

export function AppliedFilterCondition({
  condition,
}: AppliedFilterConditionProps) {
  const { field: originalField, op, value, options } = condition;
  const field = subfieldFromFilter({ field: originalField, options, value });

  return (
    <View
      style={{
        backgroundColor: theme.pillBackground,
        borderRadius: 8,
        padding: '8px 12px',
      }}
    >
      <Text style={{ fontSize: 15, lineHeight: 1.5 }}>
        <Text style={{ color: theme.pageTextPositive }}>
          {mapField(field, options)}
        </Text>{' '}
        <Text>{friendlyOp(op, null)}</Text>{' '}
        {!['onbudget', 'offbudget'].includes(op?.toLocaleLowerCase()) && (
          <Value
            value={value}
            field={field}
            inline
            valueIsRaw={
              op === 'contains' ||
              op === 'matches' ||
              op === 'doesNotContain' ||
              op === 'hasTags' ||
              op === 'hasAnyTag'
            }
          />
        )}
      </Text>
    </View>
  );
}
