import streamlit as st
import pandas as pd
st.title("Upload CSV File")
myfile = st.file_uploader("Choose a CSV file", type="csv")
if myfile is not None:
    df = pd.read_csv(myfile)
    st.write(df)