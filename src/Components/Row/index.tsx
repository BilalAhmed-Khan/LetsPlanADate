import React, {FC, memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {IRow} from '../../Interfaces';
import {vh} from '../../Utils/helpers';

const Row: FC<IRow> = ({
  style,
  children,
  justify = 'flex-start',
  align = 'center',
}) => {
  return (
    <View
      style={[
        styles.main_style,
        style,
        {justifyContent: justify, alignItems: align},
      ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  main_style: {
    flexDirection: 'row',
    marginVertical: vh,
  },
});

export default memo(Row);
