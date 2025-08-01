import { StackScreenProps } from '@react-navigation/stack';

export type RootStackParamList = {
  Drawer: undefined;
  EntryDetail: { entryId?: number; categoryId: number };
  AddCategory: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  CategoriesStack: undefined;
  Search: undefined;
};

export type CategoriesStackParamList = {
    Categories: undefined;
    EntryList: { categoryId: number; categoryName: string };
}

// For type-checking screen props
export type EntryDetailScreenProps = StackScreenProps<RootStackParamList, 'EntryDetail'>;