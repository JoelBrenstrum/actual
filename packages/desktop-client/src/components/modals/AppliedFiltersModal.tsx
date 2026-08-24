import React from 'react';
import { useTranslation } from 'react-i18next';

import { View } from '@actual-app/components/view';

import {
  Modal,
  ModalCloseButton,
  ModalHeader,
  ModalTitle,
} from '#components/common/Modal';
import { AppliedFilterCondition } from '#components/modals/AppliedFilterCondition';
import type { Modal as ModalType } from '#modals/modalsSlice';

type AppliedFiltersModalProps = Extract<
  ModalType,
  { name: 'applied-filters' }
>['options'];

export function AppliedFiltersModal({ conditions }: AppliedFiltersModalProps) {
  const { t } = useTranslation();

  return (
    <Modal name="applied-filters">
      {({ state }) => (
        <>
          <ModalHeader
            title={<ModalTitle title={t('Applied filters')} />}
            rightContent={<ModalCloseButton onPress={() => state.close()} />}
          />
          <View style={{ gap: 8, paddingTop: 5, paddingBottom: 15 }}>
            {conditions.map((condition, index) => (
              <AppliedFilterCondition key={index} condition={condition} />
            ))}
          </View>
        </>
      )}
    </Modal>
  );
}
